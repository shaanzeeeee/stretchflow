"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import type { Stretch } from "@/lib/types";

const difficultyColors: Record<string, string> = {
    beginner: "rgba(34, 197, 94, 0.2)",
    intermediate: "rgba(245, 158, 11, 0.2)",
    advanced: "rgba(239, 68, 68, 0.2)",
};

const difficultyTextColors: Record<string, string> = {
    beginner: "#4ade80",
    intermediate: "#fbbf24",
    advanced: "#f87171",
};

function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    return `${mins}m`;
}

export default function StretchCard({ stretch }: { stretch: Stretch }) {
    const addStretchToSession = useStretchStore((s) => s.addStretchToSession);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const isInSession = sessionStretches.some((s) => s.id === stretch.id);

    return (
        <div className="glass rounded-2xl p-4 flex flex-col transition-all hover:scale-[1.01]">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-3">
                <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize"
                    style={{ background: "var(--glass-bg-active)", color: "var(--accent)" }}
                >
                    {stretch.category}
                </span>
                <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize"
                    style={{
                        background: difficultyColors[stretch.difficulty] || "transparent",
                        color: difficultyTextColors[stretch.difficulty] || "var(--text-secondary)",
                    }}
                >
                    {stretch.difficulty}
                </span>
            </div>

            {/* Title */}
            <Link
                href={`/stretches/${stretch.id}`}
                className="text-sm font-semibold mb-1 hover:underline"
                style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
            >
                {stretch.name}
            </Link>

            {/* Description */}
            <p className="text-xs line-clamp-2 mb-3 flex-1" style={{ color: "var(--text-secondary)" }}>
                {stretch.description}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-3 mb-3 text-xs" style={{ color: "var(--text-muted)" }}>
                <span>⏱ {formatDuration(stretch.durationSeconds)}</span>
                <span>• {stretch.musclesTargeted.length} muscles</span>
            </div>

            {/* Action */}
            <button
                onClick={() => addStretchToSession(stretch)}
                disabled={isInSession}
                className={`w-full rounded-xl py-2 text-sm font-medium transition-all cursor-pointer ${isInSession ? "" : "btn-primary"
                    }`}
                style={
                    isInSession
                        ? {
                            background: "var(--glass-bg-active)",
                            color: "var(--accent)",
                            border: "1px solid var(--glass-border-accent)",
                            cursor: "default",
                        }
                        : {}
                }
            >
                {isInSession ? "✓ In Session" : "Add to Session"}
            </button>
        </div>
    );
}
