import type { Metadata } from "next";
import { Roboto_Slab } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { NavBar } from "@/src/components/shell/nav-bar";
import { WalletConnectButton } from "@/src/components/shell/connect-button";
import { Web3Provider } from "@/src/providers/web3-provider";
import { APP_DESCRIPTION, APP_NAME } from "@/src/lib/constants";
import { env } from "@/src/lib/env";

import "./globals.css";

const robotoSlab = Roboto_Slab({ subsets: ["latin"], variable: "--font-sans" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`min-h-screen bg-background font-sans text-foreground antialiased ${robotoSlab.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Web3Provider>
            <ToastProvider>
              {/* Fixed sidebar */}
              <div className="fixed left-0 top-0 z-40 flex h-screen w-16 flex-col items-center bg-card">
                <NavBar />
              </div>
              {/* Fixed top-right wallet button */}
              <div className="fixed right-4 top-3 z-50">
                <WalletConnectButton />
              </div>
              {/* Main content area, offset by sidebar */}
              <main className="min-h-screen pl-16">
                {children}
              </main>
            </ToastProvider>
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
