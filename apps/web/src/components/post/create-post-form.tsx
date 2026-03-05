"use client";

import { useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useWalletClient, useWaitForTransactionReceipt } from "wagmi";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitPost } from "@/src/lib/news/write-service";
import { useTxMachine } from "@/src/components/tx/tx-status-toast";
import { reportError } from "@/src/lib/errors/report-error";

const schema = z.object({
    headline: z.string().min(5, "Headline must be at least 5 characters").max(200, "Headline too long"),
    body: z.string().min(20, "Body must be at least 20 characters").max(10_000, "Body too long"),
    termsAccepted: z.literal(true, { errorMap: () => ({ message: "You must accept the terms" }) }),
});

type FormValues = z.infer<typeof schema>;

export function CreatePostForm() {
    const router = useRouter();
    const { data: walletClient } = useWalletClient();
    const [txHash, setTxHash] = useState<`0x${string}` | undefined>();
    const [mediaFile, setMediaFile] = useState<File | undefined>();
    const [mediaPreview, setMediaPreview] = useState<string | undefined>();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const hasConfirmedRef = useRef(false);
    const hasFailedReceiptRef = useRef(false);

    const {
        isLoading: isConfirming,
        isSuccess: isConfirmed,
        isError: isReceiptError,
        error: receiptError,
        data: receipt,
    } = useWaitForTransactionReceipt({
        hash: txHash,
        confirmations: 1,
    });

    const tx = useTxMachine({
        onSuccess: () => {
            router.push("/news");
        },
    });

    useEffect(() => {
        if (isConfirming && txHash) {
            tx.pending();
        }
    }, [isConfirming, txHash, tx.pending]);

    useEffect(() => {
        if (!isConfirmed || !txHash || hasConfirmedRef.current) {
            return;
        }

        if (tx.state.status !== "submitted" && tx.state.status !== "pending") {
            return;
        }

        hasConfirmedRef.current = true;
        const confirmations = Number(receipt?.confirmations ?? 1);
        tx.confirm({ confirmations });
    }, [isConfirmed, txHash, receipt, tx.confirm, tx.state.status]);

    useEffect(() => {
        if (!isReceiptError || hasFailedReceiptRef.current) {
            return;
        }

        hasFailedReceiptRef.current = true;
        const message = receiptError instanceof Error ? receiptError.message : "Transaction confirmation failed";
        tx.fail(message);
    }, [isReceiptError, receiptError, tx.fail]);

    useEffect(() => {
        hasConfirmedRef.current = false;
        hasFailedReceiptRef.current = false;
    }, [txHash]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({ resolver: zodResolver(schema) });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setMediaFile(file);
            setMediaPreview(URL.createObjectURL(file));
        }
    };

    const isSubmitting = tx.state.status === "awaiting_wallet" || tx.state.status === "submitted" || tx.state.status === "pending";

    const onSubmit = async (values: FormValues) => {
        if (!walletClient) {
            return;
        }
        
        tx.start();
        
        try {
            const [account] = await walletClient.getAddresses();
            const hash = await submitPost({
                headline: values.headline,
                body: values.body,
                media: mediaFile,
                walletClient,
                account,
            });
            setTxHash(hash);
            tx.submit(hash);
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Unknown error";
            reportError(err, {
                operation: "createPostSubmit",
                route: "/post",
                chainId: walletClient?.chain?.id,
            });
            tx.fail(msg);
        }
    };

    let buttonLabel = "Publish to blockchain";
    if (tx.state.status === "awaiting_wallet") buttonLabel = "Confirm in wallet...";
    else if (tx.state.status === "submitted" || tx.state.status === "pending") buttonLabel = "Uploading & posting...";
    else if (tx.state.status === "confirmed") buttonLabel = "Posted!";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto py-10 px-4">
            <div>
                <h1 className="text-2xl font-bold">Post Your News</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    This post will be stored on-chain and on IPFS — immutable and censorship-resistant.
                </p>
            </div>

            {/* Headline */}
            <div className="space-y-1">
                <label className="text-sm font-medium" htmlFor="headline">
                    Headline <span className="text-destructive">*</span>
                </label>
                <Input
                    id="headline"
                    placeholder="A compelling, factual headline"
                    {...register("headline")}
                    disabled={isSubmitting}
                />
                {errors.headline && (
                    <p className="text-xs text-destructive">{errors.headline.message}</p>
                )}
            </div>

            {/* Body */}
            <div className="space-y-1">
                <label className="text-sm font-medium" htmlFor="body">
                    Content <span className="text-destructive">*</span>
                </label>
                <textarea
                    id="body"
                    rows={10}
                    placeholder="Write your full article here…"
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50"
                    {...register("body")}
                    disabled={isSubmitting}
                />
                {errors.body && (
                    <p className="text-xs text-destructive">{errors.body.message}</p>
                )}
            </div>

            {/* Media upload */}
            <div className="space-y-2">
                <label className="text-sm font-medium">
                    Cover Image <span className="text-muted-foreground">(optional)</span>
                </label>
                <div
                    className="relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 transition-colors hover:border-primary/50 hover:bg-muted/50"
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    aria-label="Upload cover image"
                >
                    {mediaPreview ? (
                        <div className="relative w-full h-40 overflow-hidden rounded-md">
                            <Image src={mediaPreview} alt="Preview" fill className="object-cover" />
                        </div>
                    ) : (
                        <div className="text-center text-sm text-muted-foreground">
                            <p className="text-2xl mb-2">🖼️</p>
                            <p>Click or drag to upload an image</p>
                            <p className="text-xs mt-1">PNG, JPG, GIF, WebP up to 10MB</p>
                        </div>
                    )}
                </div>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={isSubmitting}
                />
                {mediaFile && (
                    <p className="text-xs text-muted-foreground">Selected: {mediaFile.name}</p>
                )}
            </div>

            {/* Terms of use */}
            <div className="space-y-1">
                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        type="checkbox"
                        className="mt-0.5 h-4 w-4 accent-primary"
                        {...register("termsAccepted")}
                        disabled={isSubmitting}
                    />
                    <span className="text-sm text-muted-foreground">
                        I have read and agree to the{" "}
                        <a href="/about#terms" className="underline text-foreground hover:text-primary">
                            Terms of Use
                        </a>{" "}
                        and understand that this content will be permanently stored on-chain.
                    </span>
                </label>
                {errors.termsAccepted && (
                    <p className="text-xs text-destructive">{errors.termsAccepted.message}</p>
                )}
            </div>

            {/* Submit */}
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {buttonLabel}
            </Button>
            {tx.state.status === "failed" && (
                <p className="text-xs text-destructive">{tx.state.error.slice(0, 120)}</p>
            )}
        </form>
    );
}
