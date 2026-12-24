
function decodeBase64Url(value) {
    const base64 = value
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const padded = base64.padEnd(
        Math.ceil(base64.length / 4) * 4,
        "="
    );

    const binary = atob(padded);

    return Uint8Array.from(
        binary,
        character => character.charCodeAt(0)
    );
}

async function verifySession(cookie, secret) {
    if (!cookie || !secret) return false;

    const parts = cookie.split(".");
    if (parts.length !== 2) return false;

    const [expiresText, signatureText] = parts;

    if (!/^\d+$/.test(expiresText)) return false;

    const expires = Number(expiresText);
    const now = Math.floor(Date.now() / 1000);

    if (
        !Number.isSafeInteger(expires) ||
        expires <= now ||
        expires > now + 86400
    ) {
        return false;
    }

    try {
        const key = await crypto.subtle.importKey(
            "raw",
            new TextEncoder().encode(secret),
            { name: "HMAC", hash: "SHA-256" },
            false,
            ["verify"]
        );

        return await crypto.subtle.verify(
            "HMAC",
            key,
            decodeBase64Url(signatureText),
            new TextEncoder().encode(expiresText)
        );
    } catch {
        return false;
    }
}

function getSessionCookie(request) {
    const cookies = request.headers.get("Cookie") || "";

    const sessionCookie = cookies
        .split(";")
        .map(cookie => cookie.trim())
        .find(cookie => cookie.startsWith("media_session="));

    return sessionCookie
        ? sessionCookie.substring("media_session=".length)
        : null;
}

export async function onRequest({ request, env }) {
    if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", {
            status: 405,
            headers: { Allow: "GET, HEAD" }
        });
    }

    if (!env.PRIVATE_MEDIA || !env.SESSION_SECRET) {
        return new Response("Server configuration error.", {
            status: 500
        });
    }

    const session = getSessionCookie(request);

    const authorized = await verifySession(
        session,
        env.SESSION_SECRET
    );

    if (!authorized) {
        return new Response("Unauthorized", {
            status: 401,
            headers: {
                "Cache-Control": "no-store"
            }
        });
    }

    const objectKey = "memories/Memories.mp4";

    if (request.method === "HEAD") {
        const object = await env.PRIVATE_MEDIA.head(objectKey);

        if (!object) {
            return new Response("Video not found.", {
                status: 404
            });
        }

        return new Response(null, {
            headers: {
                "Content-Type": "video/mp4",
                "Content-Length": String(object.size),
                "Accept-Ranges": "bytes",
                "Cache-Control": "private, no-store"
            }
        });
    }

    const rangeHeaders = request.headers.has("If-Range")
        ? undefined
        : request.headers;

    let object;

    try {
        object = await env.PRIVATE_MEDIA.get(objectKey, {
            range: rangeHeaders
        });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message.endsWith("(10039)")
        ) {
            const head = await env.PRIVATE_MEDIA.head(objectKey);

            return new Response("Range Not Satisfiable", {
                status: 416,
                headers: {
                    "Content-Range": `bytes */${head?.size ?? 0}`,
                    "Cache-Control": "private, no-store"
                }
            });
        }

        throw error;
    }

    if (!object) {
        return new Response("Video not found.", {
            status: 404
        });
    }

    const headers = new Headers();

    object.writeHttpMetadata(headers);

    headers.set("Content-Type", "video/mp4");
    headers.set("Accept-Ranges", "bytes");
    headers.set("ETag", object.httpEtag);
    headers.set("Cache-Control", "private, no-store");

    const range = object.range;

    if (
        range &&
        "offset" in range &&
        typeof range.offset === "number" &&
        typeof range.length === "number" &&
        range.length > 0 &&
        range.length < object.size
    ) {
        const end = range.offset + range.length - 1;

        headers.set("Content-Length", String(range.length));
        headers.set(
            "Content-Range",
            `bytes ${range.offset}-${end}/${object.size}`
        );

        return new Response(object.body, {
            status: 206,
            headers
        });
    }

    headers.set("Content-Length", String(object.size));

    return new Response(object.body, {
        headers
    });
}
