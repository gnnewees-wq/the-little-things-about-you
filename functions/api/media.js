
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

export async function onRequestGet({ request, env }) {
    // Check the R2 binding and session secret
    if (!env.PRIVATE_MEDIA || !env.SESSION_SECRET) {
        return new Response("Server configuration error.", {
            status: 500
        });
    }

    // Read the login session cookie
    const cookies = request.headers.get("Cookie") || "";
    const sessionCookie = cookies
        .split(";")
        .map(cookie => cookie.trim())
        .find(cookie => cookie.startsWith("media_session="));

    const token = sessionCookie
        ? sessionCookie.substring("media_session=".length)
        : "";

    // Reject visitors without a valid login session
    const authorized = await verifySession(
        token,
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

    // Retrieve the private video from R2
    const objectKey = "memories/Memories.mp4";
    const rangeHeader = request.headers.get("Range");

    let object;
    let status = 200;

    try {
        if (rangeHeader) {
            const match = rangeHeader.match(/^bytes=(\d*)-(\d*)$/);

            if (!match) {
                return new Response("Invalid range.", {
                    status: 416
                });
            }

            const videoInfo = await env.PRIVATE_MEDIA.head(objectKey);

            if (!videoInfo) {
                return new Response("Video not found.", {
                    status: 404
                });
            }

            const totalSize = videoInfo.size;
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
                start >= totalSize ||
                end < start ||
                start < 0
            ) {
                return new Response("Range not satisfiable.", {
                    status: 416,
                    headers: {
                        "Content-Range": `bytes */${totalSize}`
                    }
                });
            }

            end = Math.min(end, totalSize - 1);

            object = await env.PRIVATE_MEDIA.get(objectKey, {
                range: {
                    offset: start,
                    length: end - start + 1
                }
            });

            status = 206;

            const headers = new Headers({
                "Content-Type": "video/mp4",
                "Accept-Ranges": "bytes",
                "Content-Length": String(end - start + 1),
                "Content-Range": `bytes ${start}-${end}/${totalSize}`,
                "Cache-Control": "private, no-store"
            });

            return new Response(object.body, {
                status,
                headers
            });
        }

        object = await env.PRIVATE_MEDIA.get(objectKey);

        if (!object) {
            return new Response("Video not found.", {
                status: 404
            });
        }

        return new Response(object.body, {
            status: 200,
            headers: {
                "Content-Type": "video/mp4",
                "Content-Length": String(object.size),
                "Accept-Ranges": "bytes",
                "Cache-Control": "private, no-store"
            }
        });

    } catch (error) {
        console.error("Private video error:", error);

        return new Response("Unable to retrieve video.", {
            status: 500
        });
    }
}
