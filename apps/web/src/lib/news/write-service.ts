import { uploadFile, uploadJson } from "@/src/lib/ipfs/client";
import { ANONEWS_ABI, CONTRACT_ADDRESS } from "@/src/lib/contracts/client";
import type { WalletClient } from "viem";

export type SubmitPostArgs = {
    headline: string;
    body: string;
    media?: File;
    walletClient: WalletClient;
    account: `0x${string}`;
};

/**
 * Full post submission pipeline:
 * 1. (Optional) Upload media file to IPFS
 * 2. Build metadata JSON and upload to IPFS
 * 3. Call postNews(url) on the contract
 *
 * Returns the transaction hash.
 * Throws on any failure so the caller can handle error state.
 */
export async function submitPost({
    headline,
    body,
    media,
    walletClient,
    account,
}: SubmitPostArgs): Promise<`0x${string}`> {
    let mediaUrl: string | undefined;

    if (media) {
        mediaUrl = await uploadFile(media);
    }

    const metadataUrl = await uploadJson({ headline, body, media: mediaUrl });

    const txHash = await walletClient.writeContract({
        address: CONTRACT_ADDRESS,
        abi: ANONEWS_ABI,
        functionName: "postNews",
        args: [metadataUrl],
        account,
        chain: walletClient.chain ?? undefined,
    });

    return txHash;
}
