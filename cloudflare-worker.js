// Valgfri egen proxy for Norsk lesing. Lim inn i en Cloudflare Worker (gratis).
// Bruk deretter adressen i appen: https://<navn>.workers.dev/?url={url}
export default {
  async fetch(req) {
    const u = new URL(req.url).searchParams.get("url");
    if (!u || !/^https?:\/\//.test(u)) return new Response("Mangler ?url=", { status: 400 });
    const r = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 Safari/605.1.15" } });
    return new Response(r.body, { status: r.status, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": r.headers.get("Content-Type") || "text/plain" } });
  }
};
