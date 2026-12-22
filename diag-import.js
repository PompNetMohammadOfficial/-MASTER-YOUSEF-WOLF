export default {
  async fetch(request, env, ctx) {
    const id = new URL(request.url).pathname;
    try {
      if (id === "/entry") {
        const mod = await import("./wolf-self-hosted-worker.js");
        const res = await mod.default.fetch(request, env, ctx);
        const body = await res.text();
        return new Response("entry status " + res.status + " len " + body.length + " head " + body.slice(0, 120), { status: 200 });
      }
      const mod = await import("./vendor/wolf-core/worker.js");
      const res = await mod.default.fetch(request, env, ctx);
      const body = await res.text();
      return new Response("core status " + res.status + " len " + body.length + " head " + body.slice(0, 120), { status: 200 });
    } catch (error) {
      return new Response("FETCH ERROR: " + (error && error.stack ? error.stack : String(error)), { status: 500 });
    }
  }
};
