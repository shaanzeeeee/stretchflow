"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import type { Stretch } from "@/lib/types";
import { useScrollReveal } from "@/lib/useScrollReveal";

function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds} seconds`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins} minute${mins > 1 ? "s" : ""}`;
}

export default function StretchDetailClient({ stretch }: { stretch: Stretch }) {
    const ref = useScrollReveal();
    const addStretchToSession = useStretchStore((s) => s.addStretchToSession);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const isInSession = sessionStretches.some((s) => s.id === stretch.id);

    return (
        <div ref={ref}>
            {/* Background */}
            <div className="bg-page bg-forest" />

            {/* Breadcrumb */}
            <nav className="fade-in flex items-center gap-2 text-sm mb-6" style={{ color: "var(--text-muted)" }}>
                <Link href="/stretches" className="hover:text-white transition-colors">
                    Stretches
                </Link>
                <span>›</span>
                <span style={{ color: "var(--text-primary)" }}>{stretch.name}</span>
            </nav>

            {/* Detail Card */}
            <div className="fade-up glass-heavy rounded-3xl p-8 max-w-3xl mx-auto text-center">
                {/* Title */}
                <h1
                    className="text-3xl md:text-4xl font-light mb-4"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    {stretch.name}
                </h1>

                {/* Badges */}
                <div className="flex items-center justify-center gap-3 mb-4">
                    <span className="glass rounded-full px-3 py-1 text-xs font-medium capitalize"
                        style={{ color: "var(--accent)" }}>
                        {stretch.category}
                    </span>
                    <span className="glass rounded-full px-3 py-1 text-xs font-medium capitalize"
                        style={{ color: "var(--text-secondary)" }}>
                        {stretch.difficulty}
                    </span>
                    <span className="glass rounded-full px-3 py-1 text-xs font-medium"
                        style={{ color: "var(--text-secondary)" }}>
                        ⏱ {formatDuration(stretch.durationSeconds)}
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm mb-8 max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
                    {stretch.description}
                </p>

                {/* Horizontal Instructions */}
                <div className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stretch.instructions.map((step, i) => (
                        <div key={i} className="text-center">
                            <span
                                className="inline-flex w-8 h-8 rounded-lg items-center justify-center text-sm font-semibold mb-2"
                                style={{
                                    background: "var(--glass-bg-active)",
                                    color: "var(--accent)",
                                    border: "1px solid var(--glass-border-accent)",
                                }}
                            >
                                {i + 1}
                            </span>
                            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                {step}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Muscles Targeted */}
                <div className="mb-8">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                        Muscles Targeted
                    </h3>
                    <div className="flex flex-wrap justify-center gap-2">
                        {stretch.musclesTargeted.map((muscle) => (
                            <span
                                key={muscle}
                                className="glass rounded-full px-3 py-1 text-xs capitalize"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => addStretchToSession(stretch)}
                        disabled={isInSession}
                        className={isInSession ? "btn-secondary" : "btn-primary"}
                        style={
                            isInSession
                                ? {
                                    background: "var(--glass-bg-active)",
                                    color: "var(--accent)",
                                    border: "1px solid var(--glass-border-accent)",
                                    cursor: "default",
                                    borderRadius: "var(--radius-full)",
                                    padding: "0.625rem 1.5rem",
                                    fontSize: "0.875rem",
                                    fontWeight: 600,
                                }
                                : {}
                        }
                    >
                        {isInSession ? "✓ Added to Session" : "Add to Session"}
                    </button>
                    <Link href="/stretches" className="btn-secondary">
                        Back
                    </Link>
                </div>
            </div>
        </div>
    );
}
