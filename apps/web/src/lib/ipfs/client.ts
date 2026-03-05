import type { PostMetadata } from "@/src/lib/news/types";

const INFURA_PROJECT_ID = process.env.INFURA_PROJECT_ID ?? "";
const INFURA_PROJECT_SECRET = process.env.INFURA_PROJECT_SECRET ?? "";
const INFURA_GATEWAY = "https://anonnews.infura-ipfs.io/ipfs";
const INFURA_API = "https://ipfs.infura.io:5001/api/v0";

function basicAuth(): string {
    return "Basic " + Buffer.from(`${INFURA_PROJECT_ID}:${INFURA_PROJECT_SECRET}`).toString("base64");
}

/**
 * Upload a raw file to IPFS via Infura.
 * Returns the full IPFS gateway URL.
 */
export async function uploadFile(file: File): Promise<string> {
    const form = new FormData();
    form.append("file", file);

    const res = await fetch(`${INFURA_API}/add`, {
        method: "POST",
        headers: { Authorization: basicAuth() },
        body: form,
    });

    if (!res.ok) throw new Error(`IPFS uploadFile failed: ${res.statusText}`);
    const data = (await res.json()) as { Hash: string };
    return `${INFURA_GATEWAY}/${data.Hash}`;
}

/**
 * Serialize an object to JSON and upload to IPFS.
 * Returns the full IPFS gateway URL.
 */
export async function uploadJson(data: object): Promise<string> {
    const form = new FormData();
    form.append("file", new Blob([JSON.stringify(data)], { type: "application/json" }));

    const res = await fetch(`${INFURA_API}/add`, {
        method: "POST",
        headers: { Authorization: basicAuth() },
        body: form,
    });

    if (!res.ok) throw new Error(`IPFS uploadJson failed: ${res.statusText}`);
    const json = (await res.json()) as { Hash: string };
    return `${INFURA_GATEWAY}/${json.Hash}`;
}

/**
 * Fetch and parse JSON metadata from an IPFS URL.
 * Returns null if the URL is empty or the fetch fails.
 */
export async function fetchMetadata(url: string): Promise<PostMetadata | null> {
    if (!url) return null;
    try {
        const res = await fetch(url, { next: { revalidate: 3600 } });
        if (!res.ok) return null;
        const data = await res.json();

        // Validate shape minimally
        if (typeof data.headline !== "string" || typeof data.body !== "string") return null;

        return {
            headline: data.headline as string,
            body: data.body as string,
            media: typeof data.media === "string" ? data.media : undefined,
        };
    } catch {
        return null;
    }
}
