"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";

const features = [
    {
        icon: "🧠",
        title: "Mindful Routines",
        desc: "Curated sessions for stress and anxiety reduction.",
    },
    {
        icon: "🌊",
        title: "Guided Breathing",
        desc: "Sync your movement with deep, calming breaths.",
    },
    {
        icon: "✨",
        title: "Personalized Flow",
        desc: "Adaptive programs tailored to your daily needs.",
    },
];

export default function LandingPage() {
    const ref = useScrollReveal();

    return (
        <div ref={ref}>
            {/* Hero */}
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
                <h1
                    className="fade-up text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-tight max-w-3xl"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Discover Calm Through Movement
                </h1>
                <p
                    className="fade-up mt-5 text-base sm:text-lg max-w-xl leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                >
                    Mindfulness-focused stretching for stress relief and flexibility.
                    <br />
                    Breathe, move, and find your balance.
                </p>
                <Link
                    href="/dashboard"
                    className="fade-up btn-primary mt-8 px-10 py-5 text-lg font-semibold rounded-full transition-transform hover:scale-[1.02]"
                    style={{ background: "rgba(63, 63, 63, 1)", color: "#ffffff", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
                >
                    Start Stretching — Free
                </Link>

                {/* Feature cards */}
                <div className="stagger-children mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full">
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className="glass rounded-2xl p-5 text-left"
                        >
                            <span className="text-2xl block mb-2">{f.icon}</span>
                            <h3
                                className="text-sm font-semibold mb-1"
                                style={{ color: "var(--text-primary)" }}
                            >
                                {f.title}
                            </h3>
                            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="relative py-8 text-center border-t" style={{ borderColor: "var(--glass-border)" }}>
                <div className="flex items-center justify-center gap-8 text-sm" style={{ color: "var(--text-muted)" }}>
                    <Link href="/about" className="hover:text-white transition-colors">About</Link>
                    <span>Features</span>
                    <span>Pricing</span>
                    <span>Contact</span>
                </div>
            </footer>
        </div>
    );
}
