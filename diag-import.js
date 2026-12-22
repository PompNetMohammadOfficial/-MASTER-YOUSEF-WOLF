export default {
  async fetch(request, env, ctx) {
    const id = new URL(request.url).pathname;
    if (id === "/hello") return new Response("diag-dyn-hello", { status: 200 });
    try {
      const mod = await import("./vendor/wolf-core/worker.js");
      if (id === "/nodb") {
        const res = await mod.default.fetch(request, { DB: null }, ctx);
        return new Response("nodb status " + res.status + " body " + (await res.text()).slice(0, 200), { status: 200 });
      }
      const res = await mod.default.fetch(request, env, ctx);
      const body = await res.text();
      return new Response("core status " + res.status + " len " + body.length + " head " + body.slice(0, 120), { status: 200 });
    } catch (error) {
      return new Response("DYN ERROR: " + (error && error.stack ? error.stack : String(error)), { status: 500 });
    }
  }
};
