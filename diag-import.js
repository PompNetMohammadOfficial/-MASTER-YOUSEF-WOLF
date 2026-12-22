export default {
  async fetch() {
    try {
      const m = await import("./vendor/wolf-core/worker.js");
      return new Response("import only ok: " + typeof m.default.fetch, { status: 200 });
    } catch (error) {
      return new Response("IMPORT ERROR: " + (error && error.stack ? error.stack : String(error)), { status: 500 });
    }
  }
};
