import { spawn } from "node:child_process";

const base = "http://127.0.0.1:8788";
const request = (url, options = {}) => fetch(url, { ...options, signal: AbortSignal.timeout(8000) });
const child = spawn("./node_modules/.bin/wrangler", ["dev", "--config", "wrangler.zeus.toml", "--ip", "127.0.0.1", "--port", "8788", "--log-level", "error"], { stdio: ["ignore", "pipe", "pipe"] });
let output = "";
child.stdout.on("data", (b) => { output += b.toString(); });
child.stderr.on("data", (b) => { output += b.toString(); });

async function waitForServer() {
  const until = Date.now() + 30000;
  while (Date.now() < until) {
    if (child.exitCode !== null) throw new Error("ZEUS dev server exited early:\n" + output);
    try { const r = await request(base + "/"); if (r.status) return r; } catch {}
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error("ZEUS dev server did not start:\n" + output);
}
function assert(ok, message) { if (!ok) throw new Error(message + "\n" + output); }
try {
  const root = await waitForServer();
  const rootText = await root.text();
  assert(root.status === 200, "GET / must return HTTP 200; got " + root.status + " " + rootText.slice(0, 300));
  assert(/رمز|ورود|password|setup/i.test(rootText), "Fresh D1 database should show the initial setup/login screen");

  const setup = await request(base + "/api/setup-password", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "WolfStagePass_2026!" })
  });
  const setupBody = await setup.text();
  assert(setup.status === 200, "Initial setup must return HTTP 200; got " + setup.status + " " + setupBody);
  const cookie = setup.headers.get("set-cookie")?.split(";")[0];
  assert(cookie?.startsWith("panel_session="), "Initial setup must issue panel_session cookie");

  const panel = await request(base + "/panel", { headers: { cookie } });
  const panelText = await panel.text();
  assert(panel.status === 200, "Authenticated panel must return HTTP 200; got " + panel.status);
  assert(panelText.length > 1000, "Authenticated panel response is unexpectedly empty");

  const badLogin = await request(base + "/api/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "incorrect-password" })
  });
  assert(badLogin.status === 401, "Wrong password must be rejected with HTTP 401; got " + badLogin.status);

  const goodLogin = await fetch(base + "/api/login", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: "WolfStagePass_2026!" })
  });
  assert(goodLogin.status === 200 && goodLogin.headers.get("set-cookie")?.includes("panel_session="), "Correct password must create a session");

  const missingSub = await request(base + "/sub/no-such-user");
  assert(missingSub.status === 404, "Unknown subscription user must return HTTP 404; got " + missingSub.status);

  const logout = await request(base + "/api/logout", { method: "POST" });
  assert(logout.status === 200 && /Expires=Thu, 01 Jan 1970/i.test(logout.headers.get("set-cookie") || ""), "Logout must clear session cookie");

  console.log("PASS: ZEUS local D1 runtime setup, login, wrong-password rejection, authenticated panel, subscription 404 and logout.");
} finally {
  child.kill("SIGTERM");
}
