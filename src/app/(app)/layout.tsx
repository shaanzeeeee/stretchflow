"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MeshBackground } from "@/components/MeshBackground";

const NAV_ITEMS = [
    { href: "/dashboard", label: "Dashboard", icon: "⊞" },
    { href: "/stretches", label: "Stretches", icon: "✦" },
    { href: "/session", label: "Session", icon: "◉" },
    { href: "/settings", label: "Settings", icon: "⚙" },
];

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <>
            <MeshBackground />
            {/* Desktop Top Navbar */}
            <nav className="sticky top-0 z-50 hidden md:block px-6 py-3">
                <div
                    className="mx-auto max-w-6xl flex items-center justify-between glass rounded-full px-6 py-2.5"
                >
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-2 text-base font-semibold tracking-tight"
                        style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                    >
                        <span className="text-lg">🧘</span>
                        StretchFlow
                    </Link>
                    <div className="flex items-center gap-1">
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname.startsWith(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${isActive
                                        ? "glass-accent"
                                        : "hover:bg-white/5"
                                        }`}
                                    style={{
                                        color: isActive ? "var(--accent)" : "var(--text-secondary)",
                                    }}
                                >
                                    <span className="text-xs">{item.icon}</span>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="px-4 py-6 pb-24 md:pb-8 max-w-6xl mx-auto">
                {children}
            </main>

            {/* Mobile Bottom Navbar */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-3 pt-1">
                <div className="glass rounded-2xl flex items-center justify-around py-2">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${isActive ? "" : "opacity-60 hover:opacity-80"
                                    }`}
                                style={{
                                    color: isActive ? "var(--accent)" : "var(--text-secondary)",
                                }}
                            >
                                <span className="text-base">{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
