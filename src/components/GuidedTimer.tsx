"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
    useStretchStore,
    useCurrentStretch,
    useSessionProgress,
} from "@/store/useStretchStore";
import type { StretchSession } from "@/lib/types";

function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
}

function CircularTimer({
    elapsed,
    total,
}: {
    elapsed: number;
    total: number;
}) {
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    const remaining = Math.max(0, total - elapsed);
    const progress = total > 0 ? elapsed / total : 0;
    const dashOffset = circumference * (1 - progress);

    return (
        <div className="relative w-56 h-56 mx-auto">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                {/* Background ring */}
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-gray-200 dark:text-gray-700"
                />
                {/* Progress ring */}
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="text-emerald-500 transition-all duration-1000 ease-linear"
                />
            </svg>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900 tabular-nums dark:text-white">
                    {formatTime(remaining)}
                </span>
                <span className="text-sm text-gray-400 dark:text-gray-500">
                    remaining
                </span>
            </div>
        </div>
    );
}

type SessionPhase = "active" | "transition" | "complete";

export default function GuidedTimer() {
    const timerState = useStretchStore((s) => s.timerState);
    const setTimerState = useStretchStore((s) => s.setTimerState);
    const elapsedSeconds = useStretchStore((s) => s.elapsedSeconds);
    const setElapsedSeconds = useStretchStore((s) => s.setElapsedSeconds);
    const nextStretch = useStretchStore((s) => s.nextStretch);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);
    const clearSession = useStretchStore((s) => s.clearSession);
    const saveCompletedSession = useStretchStore((s) => s.saveCompletedSession);
    const currentStretch = useCurrentStretch();
    const { current, total, percentComplete } = useSessionProgress();

    const [phase, setPhase] = useState<SessionPhase>("active");
    const [transitionCount, setTransitionCount] = useState(5);
    const [rating, setRating] = useState<number>(0);
    const [showEndConfirm, setShowEndConfirm] = useState(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Clear interval on unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    // Main timer tick
    useEffect(() => {
        if (timerState !== "running" || phase !== "active" || !currentStretch) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(() => {
            setElapsedSeconds(elapsedSeconds + 1);
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [timerState, phase, elapsedSeconds, currentStretch, setElapsedSeconds]);

    // Check if current stretch time is up
    useEffect(() => {
        if (!currentStretch || timerState !== "running" || phase !== "active") return;
        if (elapsedSeconds >= currentStretch.durationSeconds) {
            // Check if last stretch
            if (current >= total) {
                setPhase("complete");
                setTimerState("idle");
            } else {
                // Transition to next
                setPhase("transition");
                setTransitionCount(5);
            }
        }
    }, [elapsedSeconds, currentStretch, timerState, phase, current, total, setTimerState]);

    // Transition countdown
    useEffect(() => {
        if (phase !== "transition") return;

        if (transitionCount <= 0) {
            nextStretch();
            setElapsedSeconds(0);
            setPhase("active");
            return;
        }

        const timer = setTimeout(() => {
            setTransitionCount((c) => c - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [phase, transitionCount, nextStretch, setElapsedSeconds]);

    const handleStart = () => {
        setTimerState("running");
        setPhase("active");
    };

    const handlePauseResume = () => {
        setTimerState(timerState === "running" ? "paused" : "running");
    };

    const handleSkip = () => {
        if (current >= total) {
            setPhase("complete");
            setTimerState("idle");
        } else {
            nextStretch();
            setElapsedSeconds(0);
        }
    };

    const handleEnd = () => {
        setPhase("complete");
        setTimerState("idle");
    };

    const handleSave = () => {
        const session: StretchSession = {
            id: Date.now().toString(),
            stretches: sessionStretches.slice(0, current),
            totalDuration: sessionStretches
                .slice(0, current)
                .reduce((sum, s) => sum + s.durationSeconds, 0),
            completedAt: new Date().toISOString(),
            rating: rating > 0 ? rating : undefined,
        };
        saveCompletedSession(session);
        clearSession();
    };

    // No stretches in session
    if (sessionStretches.length === 0 && phase !== "complete") {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-5xl mb-4">🤸</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2 dark:text-white">
                    No Stretches Queued
                </h2>
                <p className="text-gray-500 mb-6 dark:text-gray-400">
                    Add stretches to your session before starting.
                </p>
                <Link
                    href="/stretches"
                    className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                    Browse Stretches
                </Link>
            </div>
        );
    }

    // ─── Completion Screen ──────────────────────────────────────────
    if (phase === "complete") {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="text-6xl mb-4">🎉</span>
                <h2 className="text-3xl font-bold text-gray-900 mb-2 dark:text-white">
                    Session Complete!
                </h2>
                <p className="text-gray-500 mb-6 dark:text-gray-400">
                    You completed {current} of {total} stretches.
                </p>

                {/* Rating */}
                <div className="mb-8">
                    <p className="text-sm text-gray-500 mb-3 dark:text-gray-400">
                        How was this session?
                    </p>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className={`text-3xl transition-transform cursor-pointer ${star <= rating
                                        ? "scale-110"
                                        : "opacity-30 hover:opacity-60"
                                    }`}
                            >
                                ⭐
                            </button>
                        ))}
                    </div>
                </div>

                <Link
                    href="/dashboard"
                    onClick={handleSave}
                    className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                    Save & Close
                </Link>
            </div>
        );
    }

    // ─── Transition Screen ──────────────────────────────────────────
    if (phase === "transition") {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-5xl mb-4">🔄</span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2 dark:text-white">
                    Get Ready!
                </h2>
                <p className="text-gray-500 mb-1 dark:text-gray-400">Next up:</p>
                <p className="text-xl font-semibold text-emerald-600 mb-6 dark:text-emerald-400">
                    {sessionStretches[current]?.name || ""}
                </p>
                <span className="text-6xl font-bold text-gray-900 tabular-nums dark:text-white">
                    {transitionCount}
                </span>
            </div>
        );
    }

    // ─── Active Session ─────────────────────────────────────────────
    return (
        <div className="space-y-8">
            {/* Progress bar */}
            <div>
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                        Stretch {current} of {total}
                    </span>
                    <span className="text-gray-400 dark:text-gray-500">
                        {percentComplete}%
                    </span>
                </div>
                <div className="h-2 rounded-full bg-gray-200 overflow-hidden dark:bg-gray-700">
                    <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${percentComplete}%` }}
                    />
                </div>
            </div>

            {/* Current Stretch */}
            {currentStretch && (
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 dark:text-white">
                        {currentStretch.name}
                    </h2>
                    <span className="text-sm text-gray-400 capitalize dark:text-gray-500">
                        {currentStretch.category} • {currentStretch.difficulty}
                    </span>
                </div>
            )}

            {/* Timer */}
            {currentStretch && (
                <CircularTimer
                    elapsed={elapsedSeconds}
                    total={currentStretch.durationSeconds}
                />
            )}

            {/* Instructions */}
            {currentStretch && (
                <div className="max-w-md mx-auto">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 dark:text-gray-400">
                        Instructions
                    </h3>
                    <ol className="space-y-2">
                        {currentStretch.instructions.map((step, i) => (
                            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-semibold dark:bg-emerald-900/30 dark:text-emerald-400">
                                    {i + 1}
                                </span>
                                {step}
                            </li>
                        ))}
                    </ol>
                </div>
            )}

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
                {timerState === "idle" ? (
                    <button
                        onClick={handleStart}
                        className="rounded-full bg-emerald-600 px-10 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                        ▶ Start
                    </button>
                ) : (
                    <>
                        <button
                            onClick={handlePauseResume}
                            className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                            {timerState === "running" ? "⏸ Pause" : "▶ Resume"}
                        </button>
                        <button
                            onClick={handleSkip}
                            className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                            ⏭ Skip
                        </button>
                        <button
                            onClick={() => setShowEndConfirm(true)}
                            className="rounded-full border border-red-200 px-6 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                            ✕ End
                        </button>
                    </>
                )}
            </div>

            {/* End Confirmation */}
            {showEndConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 shadow-xl dark:bg-gray-800">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 dark:text-white">
                            End Session?
                        </h3>
                        <p className="text-sm text-gray-500 mb-6 dark:text-gray-400">
                            You&apos;ve completed {current - 1} of {total} stretches. End now?
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowEndConfirm(false)}
                                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 cursor-pointer dark:border-gray-600 dark:text-gray-300"
                            >
                                Continue
                            </button>
                            <button
                                onClick={() => {
                                    setShowEndConfirm(false);
                                    handleEnd();
                                }}
                                className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
                            >
                                End Session
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
