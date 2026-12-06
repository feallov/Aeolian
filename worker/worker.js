// Aeolian · SoundCloud API proxy
const API = "https://api-v2.soundcloud.com";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
};

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });

    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/"))
      return new Response("aeolian api · ok", { headers: CORS });

    if (!env.SC_CLIENT_ID)
      return new Response(JSON.stringify({ error: "SC_CLIENT_ID not set" }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...CORS },
      });

    // "/api/search/tracks" -> "https://api-v2.soundcloud.com/search/tracks"
    const target = new URL(API + url.pathname.slice(4));
    url.searchParams.forEach((v, k) => target.searchParams.set(k, v));
    target.searchParams.set("client_id", env.SC_CLIENT_ID);

    const headers = { Accept: "application/json" };
    const auth = req.headers.get("Authorization");
    if (auth) headers.Authorization = auth;

    const init = { method: req.method, headers };
    if (req.method !== "GET" && req.method !== "HEAD") init.body = req.body;

    const up = await fetch(target.toString(), init);
    return new Response(up.body, {
      status: up.status,
      headers: {
        "Content-Type": up.headers.get("Content-Type") ?? "application/json",
        "Cache-Control": "public, max-age=60",
        ...CORS,
      },
    });
  },
};
