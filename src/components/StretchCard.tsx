"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import type { Stretch } from "@/lib/types";

const difficultyColors: Record<string, string> = {
    beginner:
        "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    intermediate:
        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    advanced:
        "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const categoryColors: Record<string, string> = {
    neck: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400",
    shoulders:
        "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    back: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    hips: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    legs: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
    wrists:
        "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
    "full-body":
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};

function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
}

export default function StretchCard({ stretch }: { stretch: Stretch }) {
    const addStretchToSession = useStretchStore((s) => s.addStretchToSession);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const isInSession = sessionStretches.some((s) => s.id === stretch.id);

    return (
        <div className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:shadow-lg hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600">
            {/* Category & Difficulty Badges */}
            <div className="flex items-center gap-2 mb-3">
                <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${categoryColors[stretch.category] || ""
                        }`}
                >
                    {stretch.category}
                </span>
                <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${difficultyColors[stretch.difficulty] || ""
                        }`}
                >
                    {stretch.difficulty}
                </span>
            </div>

            {/* Name & Description */}
            <Link
                href={`/stretches/${stretch.id}`}
                className="cursor-pointer"
            >
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors dark:text-white dark:group-hover:text-emerald-400">
                    {stretch.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-3 dark:text-gray-400">
                    {stretch.description}
                </p>
            </Link>

            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-gray-400 mb-4 mt-auto dark:text-gray-500">
                <span>⏱ {formatDuration(stretch.durationSeconds)}</span>
                <span>• {stretch.musclesTargeted.length} muscles</span>
            </div>

            {/* Action */}
            <button
                onClick={() => addStretchToSession(stretch)}
                disabled={isInSession}
                className={`w-full rounded-xl py-2.5 text-sm font-semibold transition-colors cursor-pointer ${isInSession
                        ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 cursor-default"
                        : "bg-emerald-600 text-white hover:bg-emerald-700"
                    }`}
            >
                {isInSession ? "✓ In Session" : "Add to Session"}
            </button>
        </div>
    );
}
