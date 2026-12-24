
function base64url(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function createSession(secret) {
  const expires = Math.floor(Date.now() / 1000) + 86400;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(String(expires))
  );

  return `${expires}.${base64url(signature)}`;
}

export async function onRequestPost({ request, env }) {
  if (!env.MEDIA_PASSWORD || !env.SESSION_SECRET) {
    return Response.json(
      { success: false, message: "Server configuration is incomplete." },
      { status: 500 }
    );
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }

  if (
    typeof body.password !== "string" ||
    body.password.length > 256 ||
    body.password !== env.MEDIA_PASSWORD
  ) {
    return Response.json(
      { success: false, message: "Incorrect password." },
      { status: 401 }
    );
  }

  const session = await createSession(env.SESSION_SECRET);

  return Response.json(
    { success: true, message: "Access granted." },
    {
      headers: {
        "Set-Cookie":
          `media_session=${session}; HttpOnly; Secure; SameSite=Strict; Path=/api; Max-Age=86400`,
        "Cache-Control": "no-store"
      }
    }
  );
}
