"use client";

import { useWriteContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { useState, useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { CONTRACT_ADDRESS, ANONEWS_ABI } from "@/src/lib/contracts/client";
import { useTxMachine } from "@/src/components/tx/tx-status-toast";

type VoteButtonProps = {
    postId: number;
    postAuthor: `0x${string}`;
    currentVotes: number;
    onVoteSuccess?: (newVotes: number) => void;
};

export function VoteButton({ postId, postAuthor, currentVotes, onVoteSuccess }: VoteButtonProps) {
    const { address } = useAccount();
    const [optimisticVotes, setOptimisticVotes] = useState(currentVotes);
    const optimisticVotesRef = useRef(currentVotes);
    const prevTxHashRef = useRef<`0x${string}` | undefined>();
    const hasConfirmedRef = useRef(false);
    const hasFailedReceiptRef = useRef(false);

    const { writeContract, data: txHash, isPending: isWritePending, error: writeError } = useWriteContract();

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
            onVoteSuccess?.(optimisticVotesRef.current);
        },
    });

    useEffect(() => {
        optimisticVotesRef.current = optimisticVotes;
    }, [optimisticVotes]);

    useEffect(() => {
        if (txHash && txHash !== prevTxHashRef.current) {
            prevTxHashRef.current = txHash;
            hasConfirmedRef.current = false;
            hasFailedReceiptRef.current = false;
            tx.submit(txHash);
        }
    }, [txHash, tx.submit]);

    useEffect(() => {
        if (isWritePending) {
            tx.start();
        }
    }, [isWritePending, tx.start]);

    useEffect(() => {
        if (isConfirming) {
            tx.pending();
        }
    }, [isConfirming, tx.pending]);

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
        setOptimisticVotes(currentVotes);
        tx.fail(message);
    }, [isReceiptError, receiptError, currentVotes, tx.fail]);

    useEffect(() => {
        if (writeError) {
            setOptimisticVotes(currentVotes);
            tx.fail(writeError.message);
        }
    }, [writeError, currentVotes, tx.fail]);

    const isOwnPost = address?.toLowerCase() === postAuthor.toLowerCase();
    const isDisabled =
        !address ||
        isOwnPost ||
        isWritePending ||
        isConfirming ||
        tx.state.status === "confirmed" ||
        tx.state.status === "awaiting_wallet";

    const handleVote = () => {
        if (!address) {
            return;
        }
        if (isOwnPost) {
            return;
        }

        const newVotes = optimisticVotes + 1;
        optimisticVotesRef.current = newVotes;
        setOptimisticVotes(newVotes);

        writeContract(
            {
                address: CONTRACT_ADDRESS,
                abi: ANONEWS_ABI,
                functionName: "voteNews",
                args: [BigInt(postId)],
            },
            {
                onSuccess: () => {
                    setOptimisticVotes(newVotes);
                },
                onError: () => {
                    setOptimisticVotes(currentVotes);
                },
            },
        );
    };

    let label = "▲ Vote";
    if (tx.state.status === "awaiting_wallet") label = "Confirm in wallet…";
    else if (tx.state.status === "submitted" || tx.state.status === "pending") label = "Confirming…";
    else if (tx.state.status === "confirmed") label = "✓ Voted";
    else if (isOwnPost) label = "Your post";
    else if (!address) label = "Connect to vote";

    return (
        <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-muted-foreground">
                {optimisticVotes} {optimisticVotes === 1 ? "vote" : "votes"}
            </span>
            <Button
                variant={tx.state.status === "confirmed" ? "secondary" : "default"}
                size="sm"
                onClick={handleVote}
                disabled={isDisabled}
                aria-label={`Vote for post ${postId}`}
            >
                {label}
            </Button>
            {tx.state.status === "failed" && (
                <p className="text-xs text-destructive">{tx.state.error.slice(0, 80)}</p>
            )}
        </div>
    );
}
