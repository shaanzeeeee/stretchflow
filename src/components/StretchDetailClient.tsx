"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import type { Stretch } from "@/lib/types";

const difficultyColors: Record<string, string> = {
    beginner: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    advanced: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds} seconds`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins} minute${mins > 1 ? "s" : ""}`;
}

export default function StretchDetailClient({ stretch }: { stretch: Stretch }) {
    const addStretchToSession = useStretchStore((s) => s.addStretchToSession);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const isInSession = sessionStretches.some((s) => s.id === stretch.id);

    return (
        <div className="max-w-2xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 dark:text-gray-400">
                <Link
                    href="/stretches"
                    className="hover:text-emerald-600 transition-colors"
                >
                    Stretches
                </Link>
                <span>›</span>
                <span className="text-gray-900 dark:text-white">{stretch.name}</span>
            </nav>

            {/* Header */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                        {stretch.category}
                    </span>
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${difficultyColors[stretch.difficulty] || ""
                            }`}
                    >
                        {stretch.difficulty}
                    </span>
                    <span className="text-sm text-gray-400 dark:text-gray-500">
                        ⏱ {formatDuration(stretch.durationSeconds)}
                    </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stretch.name}
                </h1>
                <p className="text-gray-600 mt-2 dark:text-gray-400">
                    {stretch.description}
                </p>
            </div>

            {/* Instructions */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 dark:text-white">
                    Instructions
                </h2>
                <ol className="space-y-3">
                    {stretch.instructions.map((step, i) => (
                        <li key={i} className="flex gap-3">
                            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-semibold dark:bg-emerald-900/30 dark:text-emerald-400">
                                {i + 1}
                            </span>
                            <span className="text-gray-700 pt-0.5 dark:text-gray-300">
                                {step}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>

            {/* Muscles */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-3 dark:text-white">
                    Muscles Targeted
                </h2>
                <div className="flex flex-wrap gap-2">
                    {stretch.musclesTargeted.map((muscle) => (
                        <span
                            key={muscle}
                            className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600 capitalize dark:bg-gray-700 dark:text-gray-300"
                        >
                            {muscle}
                        </span>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <button
                    onClick={() => addStretchToSession(stretch)}
                    disabled={isInSession}
                    className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-colors cursor-pointer ${isInSession
                            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 cursor-default"
                            : "bg-emerald-600 text-white hover:bg-emerald-700"
                        }`}
                >
                    {isInSession ? "✓ Added to Session" : "Add to Session"}
                </button>
                <Link
                    href="/stretches"
                    className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                    Back
                </Link>
            </div>
        </div>
    );
}
