"use client";

import Link from "next/link";
import { MeshBackground } from "@/components/MeshBackground";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MeshBackground />
      {/* Transparent glassmorphism navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
          >
            <span className="text-xl">🧘</span>
            StretchFlow
          </Link>
        </div>
      </nav>
      <main>{children}</main>
    </>
  );
}
