export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      try {
        const row = await env.DB.prepare("SELECT 1 AS ok").first();
        return Response.json({ ok: true, db: row });
      } catch (err) {
        return Response.json(
          { ok: false, error: err?.message || "DB error" },
          { status: 500 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
