"use client";

import { useAccount, useChainId, useDisconnect } from "wagmi";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ACTIVE_CHAIN } from "@/src/lib/constants";

export default function SettingsPage() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Wallet and network configuration.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Wallet</CardTitle>
          <CardDescription>Your connected wallet and address.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {isConnected && address ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm font-mono text-muted-foreground break-all">{address}</p>
                <Badge variant="secondary" className="ml-2 shrink-0">Connected</Badge>
              </div>
              <Link href={`/profile/${address}`} className="text-sm underline text-primary">
                View my posts
              </Link>
              <div>
                <Button variant="outline" size="sm" onClick={() => disconnect()}>
                  Disconnect
                </Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No wallet connected.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Network</CardTitle>
          <CardDescription>Active blockchain network for this deployment.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Name:</span>
            <span className="font-semibold">{ACTIVE_CHAIN.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Chain ID:</span>
            <span className="font-semibold">{ACTIVE_CHAIN.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Connected:</span>
            <span className="font-semibold">{chainId}</span>
          </div>
          <a
            href={ACTIVE_CHAIN.blockExplorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline text-xs"
          >
            Open block explorer ↗
          </a>
        </CardContent>
      </Card>
    </div>
  );
}