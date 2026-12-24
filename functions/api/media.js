
function decodeBase64Url(value) {
    const base64 = value
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const binary = atob(base64);
    return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function verifySession(token, secret) {
    if (!token || !secret) return false;

    const parts = token.split(".");
    if (parts.length !== 2) return false;

    const [expiresText, signatureText] = parts;
    const expires = Number(expiresText);

    if (!Number.isInteger(expires) ||
        expires <= Math.floor(Date.now() / 1000)) {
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

// Only these files can be retrieved through this endpoint.
const allowedMedia = {
    "memories/Memories.mp4": "video/mp4",

    "music/new-jeans-playlist.mp3": "audio/mpeg",
    "music/out-of-time.mp3": "audio/mpeg",
    "music/its-a-wrap.mp3": "audio/mpeg",
    "music/you-are-not-alone.mp3": "audio/mpeg",
    "music/egotistic.mp3": "audio/mpeg",
    "music/all-i-ask.mp3": "audio/mpeg"
};

export async function onRequestGet({ request, env }) {
    if (!env.PRIVATE_MEDIA || !env.SESSION_SECRET) {
        return new Response("Server configuration error.", {
            status: 500
        });
    }

    // Check login session
    const cookies = request.headers.get("Cookie") || "";

    const sessionCookie = cookies
        .split(";")
        .map(cookie => cookie.trim())
        .find(cookie => cookie.startsWith("media_session="));

    const token = sessionCookie
        ? sessionCookie.substring("media_session=".length)
        : "";

    const authorized = await verifySession(
        token,
        env.SESSION_SECRET
    );

    if (!authorized) {
        return new Response("Unauthorized", {
            status: 401,
            headers: {
                "Cache-Control": "private, no-store"
            }
        });
    }

    // Default file is the existing memories video.
    const url = new URL(request.url);
    const requestedFile =
        url.searchParams.get("file") || "memories/Memories.mp4";

    // Reject anything not on the allowed list.
    const contentType = allowedMedia[requestedFile];

    if (!contentType) {
        return new Response("Media not found.", {
            status: 404,
            headers: {
                "Cache-Control": "private, no-store"
            }
        });
    }

    try {
        const rangeHeader = request.headers.get("Range");

        if (rangeHeader) {
            const match = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);

            if (!match || (!match[1] && !match[2])) {
                return new Response("Invalid range.", {
                    status: 416
                });
            }

            const info = await env.PRIVATE_MEDIA.head(requestedFile);

            if (!info) {
                return new Response("Media not found.", {
                    status: 404
                });
            }

            const totalSize = info.size;
            let start;
            let end;

            if (match[1] === "") {
                const suffixLength = Number(match[2]);

                if (!suffixLength) {
                    return new Response("Invalid range.", {
                        status: 416
                    });
                }

                start = Math.max(0, totalSize - suffixLength);
                end = totalSize - 1;
            } else {
                start = Number(match[1]);
                end = match[2] === ""
                    ? totalSize - 1
                    : Number(match[2]);
            }

            if (
                !Number.isSafeInteger(start) ||
                !Number.isSafeInteger(end) ||
                start < 0 ||
                start >= totalSize ||
                end < start
            ) {
                return new Response("Range not satisfiable.", {
                    status: 416,
                    headers: {
                        "Content-Range": `bytes */${totalSize}`
                    }
                });
            }

            end = Math.min(end, totalSize - 1);

            const object = await env.PRIVATE_MEDIA.get(
                requestedFile,
                {
                    range: {
                        offset: start,
                        length: end - start + 1
                    }
                }
            );

            if (!object) {
                return new Response("Media not found.", {
                    status: 404
                });
            }

            return new Response(object.body, {
                status: 206,
                headers: {
                    "Content-Type": contentType,
                    "Accept-Ranges": "bytes",
                    "Content-Length": String(end - start + 1),
                    "Content-Range":
                        `bytes ${start}-${end}/${totalSize}`,
                    "Cache-Control": "private, no-store"
                }
            });
        }

        // Retrieve the complete file when no range is requested.
        const object = await env.PRIVATE_MEDIA.get(requestedFile);

        if (!object) {
            return new Response("Media not found.", {
                status: 404
            });
        }

        return new Response(object.body, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                "Content-Length": String(object.size),
                "Accept-Ranges": "bytes",
                "Cache-Control": "private, no-store"
            }
        });

    } catch (error) {
        console.error("Private media error:", error);

        return new Response("Unable to retrieve media.", {
            status: 500
        });
    }
}
