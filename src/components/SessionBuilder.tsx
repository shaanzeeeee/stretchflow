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
        <div className="space-y-6">
            {/* Presets */}
            <div>
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 dark:text-gray-400">
                    Quick Start Presets
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PRESETS.map((preset) => (
                        <button
                            key={preset.label}
                            onClick={() => loadPreset(preset.ids)}
                            className="rounded-xl border border-gray-200 p-4 text-left hover:border-emerald-400 hover:bg-emerald-50/50 transition-all cursor-pointer dark:border-gray-700 dark:hover:border-emerald-500 dark:hover:bg-emerald-900/10"
                        >
                            <span className="text-2xl">{preset.icon}</span>
                            <div className="text-sm font-semibold text-gray-900 mt-2 dark:text-white">
                                {preset.label}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                {preset.ids.length} stretches
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Stretch List */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400">
                        Your Session ({sessionStretches.length} stretches)
                    </h2>
                    {sessionStretches.length > 0 && (
                        <button
                            onClick={clearSession}
                            className="text-xs text-red-500 hover:text-red-700 font-medium cursor-pointer"
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {sessionStretches.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-gray-200 py-12 text-center dark:border-gray-700">
                        <span className="text-3xl block mb-3">🤸</span>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            No stretches yet. Browse stretches or pick a preset above!
                        </p>
                        <Link
                            href="/stretches"
                            className="inline-block mt-4 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                        >
                            Browse Stretches
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {sessionStretches.map((stretch, index) => (
                            <div
                                key={stretch.id}
                                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-800"
                            >
                                {/* Reorder buttons */}
                                <div className="flex flex-col gap-0.5">
                                    <button
                                        onClick={() => moveUp(index)}
                                        disabled={index === 0}
                                        className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-xs cursor-pointer disabled:cursor-default"
                                        aria-label="Move up"
                                    >
                                        ▲
                                    </button>
                                    <button
                                        onClick={() => moveDown(index)}
                                        disabled={index === sessionStretches.length - 1}
                                        className="text-gray-400 hover:text-gray-600 disabled:opacity-30 text-xs cursor-pointer disabled:cursor-default"
                                        aria-label="Move down"
                                    >
                                        ▼
                                    </button>
                                </div>

                                {/* Number */}
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-semibold dark:bg-emerald-900/30 dark:text-emerald-400">
                                    {index + 1}
                                </span>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-gray-900 truncate dark:text-white">
                                        {stretch.name}
                                    </div>
                                    <div className="text-xs text-gray-400 dark:text-gray-500">
                                        {formatDuration(stretch.durationSeconds)} • {stretch.category}
                                    </div>
                                </div>

                                {/* Remove */}
                                <button
                                    onClick={() => removeStretchFromSession(stretch.id)}
                                    className="text-gray-400 hover:text-red-500 transition-colors text-lg cursor-pointer"
                                    aria-label={`Remove ${stretch.name}`}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Bottom Bar */}
            {sessionStretches.length > 0 && (
                <div className="sticky bottom-16 md:bottom-0 rounded-2xl bg-white border border-gray-200 p-4 flex items-center justify-between shadow-lg dark:bg-gray-800 dark:border-gray-700">
                    <div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            {sessionStretches.length} stretches
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            Total: {formatDuration(totalDuration)}
                        </div>
                    </div>
                    <Link
                        href="/session"
                        className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                        Start Session →
                    </Link>
                </div>
            )}
        </div>
    );
}
