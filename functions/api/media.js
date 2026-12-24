function decodeBase64Url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function isValidSession(request, secret) {
  const cookieHeader = request.headers.get("Cookie") || "";
  const cookie = cookieHeader.split(";").map(p => p.trim())
    .find(p => p.startsWith("media_session="));
  if (!cookie) return false;

  const token = cookie.slice("media_session=".length);
  const dot = token.indexOf(".");
  if (dot < 1) return false;

  const expiresText = token.slice(0, dot);
  const expires = Number(expiresText);
  if (!Number.isSafeInteger(expires) || expires <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  try {
    const key = await crypto.subtle.importKey(
      "raw", new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" }, false, ["verify"]
    );
    return await crypto.subtle.verify(
      "HMAC", key, decodeBase64Url(token.slice(dot + 1)),
      new TextEncoder().encode(expiresText)
    );
  } catch {
    return false;
  }
}

export async function onRequestGet({ request, env }) {
  if (!env.SESSION_SECRET || !env.PRIVATE_MEDIA) {
    return new Response("Server configuration is incomplete.", {
      status: 500, headers: { "Cache-Control": "no-store" }
    });
  }

  if (!(await isValidSession(request, env.SESSION_SECRET))) {
    return new Response("Unauthorized", {
      status: 401,
      headers: {
        "Cache-Control": "no-store",
        "Content-Type": "text/plain; charset=utf-8"
      }
    });
  }

  // Fixed R2 object key: users cannot request arbitrary bucket files.
  const objectKey = "memories/Memories.mp4";
  const rangeHeaders = request.headers.has("If-Range") ? undefined : request.headers;
  let object;

  try {
    object = await env.PRIVATE_MEDIA.get(objectKey, { range: rangeHeaders });
  } catch (error) {
    if (error instanceof Error && error.message.endsWith("(10039)")) {
      const head = await env.PRIVATE_MEDIA.head(objectKey);
      if (!head) {
        return new Response("Memory video not found in private storage.", { status: 404 });
      }
      return new Response("Range Not Satisfiable", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${head.size}`,
          "Cache-Control": "no-store"
        }
      });
    }
    throw error;
  }

  if (!object) {
    return new Response("Memory video not found in private storage.", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("Content-Type", "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "private, no-store");
  headers.set("X-Content-Type-Options", "nosniff");

  const range = object.range;
  if (range && "offset" in range &&
      typeof range.offset === "number" &&
      typeof range.length === "number" &&
      range.length > 0 && range.length < object.size) {
    const end = range.offset + range.length - 1;
    headers.set("Content-Range", `bytes ${range.offset}-${end}/${object.size}`);
    headers.set("Content-Length", String(range.length));
    return new Response(object.body, { status: 206, headers });
  }

  headers.set("Content-Length", String(object.size));
  return new Response(object.body, { headers });
}
