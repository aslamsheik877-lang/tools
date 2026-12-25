// Cloudflare Pages Function: proxy /api/* JSON calls to the Railway
// backend, adding the secret X-App-Token header server-side.
// Required Pages environment variables (Production + Preview):
//   BACKEND_URL  e.g. https://tools-backend.up.railway.app  (no trailing /)
//   APP_TOKEN    same secret value as the Railway backend's APP_TOKEN
// The token must never be put in frontend/browser code.
export async function onRequest(context) {
  const { request, env } = context;
  const backend = (env.BACKEND_URL || "").replace(/\/+$/, "");
  const token = env.APP_TOKEN || "";
  if (!backend || !token) {
    return Response.json(
      { error: "Server configured nahi hai (BACKEND_URL / APP_TOKEN set nahi)." },
      { status: 503 },
    );
  }

  const url = new URL(request.url);
  const target = backend + url.pathname + url.search;

  const headers = new Headers();
  const contentType = request.headers.get("Content-Type");
  if (contentType) headers.set("Content-Type", contentType);
  headers.set("X-App-Token", token);
  const clientIp = request.headers.get("CF-Connecting-IP");
  if (clientIp) headers.set("X-Forwarded-For", clientIp);

  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }

  let upstream;
  try {
    upstream = await fetch(target, init);
  } catch {
    return Response.json(
      { error: "Backend se rabta nahi ho saka — thodi dair baad try karein." },
      { status: 502 },
    );
  }

  const outHeaders = new Headers();
  const upstreamType = upstream.headers.get("Content-Type");
  if (upstreamType) outHeaders.set("Content-Type", upstreamType);
  return new Response(upstream.body, {
    status: upstream.status,
    headers: outHeaders,
  });
}
