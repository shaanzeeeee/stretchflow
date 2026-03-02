"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import { stretches as allStretches } from "@/lib/data/stretches";

const PRESETS = [
    { label: "Quick 5-min", icon: "⚡", ids: ["neck-tilt-side", "shoulder-rolls", "wrist-circles", "standing-back-extension"] },
    { label: "Desk Break 10-min", icon: "🖥️", ids: ["chin-tuck", "cross-body-shoulder", "seated-spinal-twist", "wrist-flexor-stretch", "wrist-extensor-stretch", "figure-four", "standing-full-body"] },
    { label: "Full Body 20-min", icon: "🧘", ids: ["neck-rotation", "doorway-chest-stretch", "cat-cow", "hip-flexor-lunge", "standing-quad-stretch", "standing-hamstring", "calf-stretch-wall", "downward-dog", "world-greatest-stretch", "butterfly-stretch"] },
];

function formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs}s`;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

export default function SessionBuilder() {
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const removeStretchFromSession = useStretchStore((s) => s.removeStretchFromSession);
    const reorderSession = useStretchStore((s) => s.reorderSession);
    const clearSession = useStretchStore((s) => s.clearSession);
    const addStretchToSession = useStretchStore((s) => s.addStretchToSession);

    const totalDuration = sessionStretches.reduce((sum, s) => sum + s.durationSeconds, 0);

    const loadPreset = (ids: string[]) => {
        clearSession();
        ids.forEach((id) => {
            const stretch = allStretches.find((s) => s.id === id);
            if (stretch) addStretchToSession(stretch);
        });
    };

    const moveUp = (index: number) => {
        if (index > 0) reorderSession(index, index - 1);
    };
    const moveDown = (index: number) => {
        if (index < sessionStretches.length - 1) reorderSession(index, index + 1);
    };

    return (
        <div className="space-y-5">
            {/* Presets */}
            <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
                    Quick Start Presets
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PRESETS.map((preset) => (
                        <button
                            key={preset.label}
                            onClick={() => loadPreset(preset.ids)}
                            className="glass rounded-xl p-4 text-left glass-hover cursor-pointer transition-all"
                        >
                            <span className="text-2xl">{preset.icon}</span>
                            <div className="text-sm font-semibold mt-2" style={{ color: "var(--text-primary)" }}>
                                {preset.label}
                            </div>
                            <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                                {preset.ids.length} stretches
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Session List */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                        Your Session ({sessionStretches.length} stretches)
                    </h2>
                    {sessionStretches.length > 0 && (
                        <button onClick={clearSession} className="text-xs font-medium cursor-pointer" style={{ color: "var(--text-muted)" }}>
                            Clear All
                        </button>
                    )}
                </div>

                {sessionStretches.length === 0 ? (
                    <div className="glass rounded-2xl py-10 text-center">
                        <span className="text-3xl block mb-3">🤸</span>
                        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                            No stretches yet. Browse stretches or pick a preset above!
                        </p>
                        <Link href="/stretches" className="btn-primary">
                            Browse Stretches
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {sessionStretches.map((stretch, index) => (
                            <div
                                key={stretch.id}
                                className="glass rounded-xl px-4 py-3 flex items-center gap-3 transition-all"
                            >
                                {/* Reorder */}
                                <div className="flex flex-col gap-0.5">
                                    <button onClick={() => moveUp(index)} disabled={index === 0}
                                        className="text-xs cursor-pointer disabled:opacity-20 disabled:cursor-default" style={{ color: "var(--text-muted)" }} aria-label="Move up">▲</button>
                                    <button onClick={() => moveDown(index)} disabled={index === sessionStretches.length - 1}
                                        className="text-xs cursor-pointer disabled:opacity-20 disabled:cursor-default" style={{ color: "var(--text-muted)" }} aria-label="Move down">▼</button>
                                </div>

                                {/* Number */}
                                <span
                                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold"
                                    style={{ background: "var(--glass-bg-active)", color: "var(--accent)", border: "1px solid var(--glass-border-accent)" }}
                                >
                                    {index + 1}
                                </span>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>
                                        {stretch.name}
                                    </div>
                                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                                        {formatDuration(stretch.durationSeconds)} • {stretch.category}
                                    </div>
                                </div>

                                {/* Remove */}
                                <button onClick={() => removeStretchFromSession(stretch.id)}
                                    className="text-lg cursor-pointer transition-colors hover:text-red-400" style={{ color: "var(--text-muted)" }}
                                    aria-label={`Remove ${stretch.name}`}>✕</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Bottom Bar */}
            {sessionStretches.length > 0 && (
                <div className="sticky bottom-16 md:bottom-0 glass rounded-2xl p-4 flex items-center justify-between">
                    <div>
                        <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                            {sessionStretches.length} stretches
                        </div>
                        <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                            Total: {formatDuration(totalDuration)}
                        </div>
                    </div>
                    <Link href="/session" className="btn-primary text-white">
                        Start Session →
                    </Link>
                </div>
            )}
        </div>
    );
}
