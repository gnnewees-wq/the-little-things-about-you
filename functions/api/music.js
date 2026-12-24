
function decodeBase64Url(value) {
    const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(base64);
    return Uint8Array.from(binary, c => c.charCodeAt(0));
}

async function verifySession(token, secret) {
    if (!token || !secret) return false;

    const parts = token.split(".");
    if (parts.length !== 2) return false;

    const [expiresText, signatureText] = parts;

    if (Number(expiresText) <= Math.floor(Date.now() / 1000)) {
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

export async function onRequestGet({ request, env }) {
    if (!env.PRIVATE_MEDIA || !env.SESSION_SECRET) {
        return new Response("Server configuration error", { status: 500 });
    }

    const cookies = request.headers.get("Cookie") || "";
    const sessionCookie = cookies
        .split(";")
        .map(c => c.trim())
        .find(c => c.startsWith("media_session="));

    const token = sessionCookie
        ? sessionCookie.substring("media_session=".length)
        : "";

    if (!await verifySession(token, env.SESSION_SECRET)) {
        return new Response("Unauthorized", {
            status: 401,
            headers: { "Cache-Control": "no-store" }
        });
    }

    const allowedTracks = [
        "new-jeans-playlist.mp3",
        "out-of-time.mp3",
        "its-a-wrap.mp3",
        "you-are-not-alone.mp3",
        "egotistic.mp3",
        "all-i-ask.mp3"
    ];

    const track = new URL(request.url).searchParams.get("track");

    if (!allowedTracks.includes(track)) {
        return new Response("Track not found", { status: 404 });
    }

    const key = `music/${track}`;

    try {
        const info = await env.PRIVATE_MEDIA.head(key);

        if (!info) {
            return new Response("Track not found", { status: 404 });
        }

        const rangeHeader = request.headers.get("Range");
        let object;
        let status = 200;

        const headers = new Headers({
            "Content-Type": "audio/mpeg",
            "Accept-Ranges": "bytes",
            "Cache-Control": "private, no-store"
        });

        if (rangeHeader) {
            const match = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);

            if (!match) {
                return new Response(null, {
                    status: 416,
                    headers: { "Content-Range": `bytes */${info.size}` }
                });
            }

            let start;
            let end;

            if (match[1] === "") {
                const suffix = Number(match[2]);
                if (!suffix) {
                    return new Response(null, { status: 416 });
                }
                start = Math.max(0, info.size - suffix);
                end = info.size - 1;
            } else {
                start = Number(match[1]);
                end = match[2] ? Number(match[2]) : info.size - 1;
            }

            if (start >= info.size || end < start) {
                return new Response(null, {
                    status: 416,
                    headers: { "Content-Range": `bytes */${info.size}` }
                });
            }

            end = Math.min(end, info.size - 1);

            object = await env.PRIVATE_MEDIA.get(key, {
                range: { offset: start, length: end - start + 1 }
            });

            status = 206;

            headers.set("Content-Length", String(end - start + 1));
            headers.set("Content-Range", `bytes ${start}-${end}/${info.size}`);
        } else {
            object = await env.PRIVATE_MEDIA.get(key);

            headers.set("Content-Length", String(info.size));
        }

        if (!object) {
            return new Response("Track not found", { status: 404 });
        }

        return new Response(object.body, { status, headers });

    } catch (error) {
        console.error("Music API error:", error);
        return new Response("Unable to retrieve music", { status: 500 });
    }
}
