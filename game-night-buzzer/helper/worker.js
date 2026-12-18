// J-Archive helper for Game Night Buzzer.
// A tiny Cloudflare Worker that fetches one J-Archive game page and lets the
// buzzer site read it. It only fetches showgame pages, so it isn't an open proxy.
export default {
  async fetch(request) {
    const cors = { "Access-Control-Allow-Origin": "*" };
    if (request.method === "OPTIONS") return new Response(null, { headers: { ...cors, "Access-Control-Allow-Methods": "GET" } });
    const id = new URL(request.url).searchParams.get("game_id") || "";
    if (!/^\d{1,6}$/.test(id)) {
      return new Response("Add ?game_id=1234 to the address.", { status: 400, headers: cors });
    }
    const upstream = await fetch("https://j-archive.com/showgame.php?game_id=" + id, {
      headers: { "User-Agent": "GameNightBuzzer/1.0 (personal game night)" },
      cf: { cacheTtl: 86400, cacheEverything: true },
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: { ...cors, "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=86400" },
    });
  },
};
