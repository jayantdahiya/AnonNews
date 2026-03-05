"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccount } from "wagmi";
import { Newspaper, PenSquare, Info, User } from "lucide-react";

const NAV_LINKS = [
    { href: "/news", label: "Feed", icon: <Newspaper className="w-6 h-6 stroke-[2.5px]" /> },
    { href: "/post", label: "Post", icon: <PenSquare className="w-6 h-6 stroke-[2.5px]" /> },
    { href: "/about", label: "About", icon: <Info className="w-6 h-6 stroke-[2.5px]" /> },
];

export function NavBar() {
    const pathname = usePathname();
    const { address } = useAccount();

    const links = address
        ? [...NAV_LINKS, { href: `/profile/${address}`, label: "Profile", icon: <User className="w-6 h-6 stroke-[2.5px]" /> }]
        : NAV_LINKS;

    return (
        <nav className="flex flex-col items-center justify-start gap-4 pt-4 w-full h-full bg-card border-r-4 border-dashed border-border">
            {/* Logo mark */}
            <Link
                href="/"
                className="flex items-center justify-center w-12 h-12 text-3xl font-black text-primary mb-6 hover:scale-110 transition-transform bg-accent border-4 border-dashed border-border"
                title="AnonNews"
            >
                A
            </Link>

            {links.map(({ href, label, icon }) => {
                const isActive = pathname === href || pathname.startsWith(href + "/");
                return (
                    <Link
                        key={href}
                        href={href}
                        title={label}
                        className={[
                            "relative flex items-center justify-center w-12 h-12 text-2xl transition-all duration-150",
                            isActive
                                ? "bg-primary text-primary-foreground border-4 border-dashed border-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground border-4 border-transparent hover:border-dashed hover:border-primary/50",
                        ].join(" ")}
                    >
                        <span aria-hidden="true">{icon}</span>
                        <span className="sr-only">{label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
