import core from "./vendor/wolf-core/worker.js";

export default {
  async fetch(request, env, ctx) {
    const id = new URL(request.url).pathname;
    if (id === "/hello") return new Response("diag-call-hello", { status: 200 });
    if (id === "/nodb") {
      try {
        const res = await core.fetch(request, { DB: null }, ctx);
        return new Response("nodb status " + res.status + " body " + (await res.text()).slice(0, 200), { status: 200 });
      } catch (error) {
        return new Response("NODB ERROR: " + (error && error.stack ? error.stack : String(error)), { status: 500 });
      }
    }
    try {
      const res = await core.fetch(request, env, ctx);
      const body = await res.text();
      return new Response("core status " + res.status + " len " + body.length + " head " + body.slice(0, 120), { status: 200 });
    } catch (error) {
      return new Response("FETCH ERROR: " + (error && error.stack ? error.stack : String(error)), { status: 500 });
    }
  }
};
