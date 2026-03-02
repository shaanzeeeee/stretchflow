"use client";

import { useState, useEffect, useRef } from "react";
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

/* ─── Glowing Circular Timer ──────────────────────────────────────────── */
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
                    cx="100" cy="100" r={radius}
                    fill="none" strokeWidth="6"
                    className="timer-ring-bg"
                />
                {/* Outer glow ring (subtle) */}
                <circle
                    cx="100" cy="100" r={radius + 4}
                    fill="none" strokeWidth="1"
                    stroke="var(--accent-glow-soft)"
                    className="timer-glow-pulse"
                />
                {/* Progress ring */}
                <circle
                    cx="100" cy="100" r={radius}
                    fill="none" strokeWidth="6" strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="timer-ring-progress"
                />
            </svg>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                    className="text-4xl font-bold tabular-nums"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    {formatTime(remaining)}
                </span>
                <span className="text-sm" style={{ color: "var(--text-muted)" }}>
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

    useEffect(() => {
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, []);

    useEffect(() => {
        if (timerState !== "running" || phase !== "active" || !currentStretch) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }
        intervalRef.current = setInterval(() => {
            setElapsedSeconds(elapsedSeconds + 1);
        }, 1000);
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [timerState, phase, elapsedSeconds, currentStretch, setElapsedSeconds]);

    useEffect(() => {
        if (!currentStretch || timerState !== "running" || phase !== "active") return;
        if (elapsedSeconds >= currentStretch.durationSeconds) {
            if (current >= total) {
                setPhase("complete");
                setTimerState("idle");
            } else {
                setPhase("transition");
                setTransitionCount(5);
            }
        }
    }, [elapsedSeconds, currentStretch, timerState, phase, current, total, setTimerState]);

    useEffect(() => {
        if (phase !== "transition") return;
        if (transitionCount <= 0) {
            nextStretch();
            setElapsedSeconds(0);
            setPhase("active");
            return;
        }
        const timer = setTimeout(() => setTransitionCount((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [phase, transitionCount, nextStretch, setElapsedSeconds]);

    const handleStart = () => { setTimerState("running"); setPhase("active"); };
    const handlePauseResume = () => { setTimerState(timerState === "running" ? "paused" : "running"); };
    const handleSkip = () => {
        if (current >= total) { setPhase("complete"); setTimerState("idle"); }
        else { nextStretch(); setElapsedSeconds(0); }
    };
    const handleEnd = () => { setPhase("complete"); setTimerState("idle"); };
    const handleSave = () => {
        const session: StretchSession = {
            id: Date.now().toString(),
            stretches: sessionStretches.slice(0, current),
            totalDuration: sessionStretches.slice(0, current).reduce((sum, s) => sum + s.durationSeconds, 0),
            completedAt: new Date().toISOString(),
            rating: rating > 0 ? rating : undefined,
        };
        saveCompletedSession(session);
        clearSession();
    };

    // ─── Empty state ────────────────────────────────────────────────
    if (sessionStretches.length === 0 && phase !== "complete") {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-5xl mb-4">🤸</span>
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                    No Stretches Queued
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                    Add stretches to your session before starting.
                </p>
                <Link href="/stretches" className="btn-primary">
                    Browse Stretches
                </Link>
            </div>
        );
    }

    // ─── Complete ───────────────────────────────────────────────────
    if (phase === "complete") {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <span className="text-6xl mb-4">🎉</span>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                    Session Complete!
                </h2>
                <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                    You completed {current} of {total} stretches.
                </p>
                <div className="mb-8">
                    <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>How was this session?</p>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button key={star} onClick={() => setRating(star)}
                                className={`text-3xl transition-transform cursor-pointer ${star <= rating ? "scale-110" : "opacity-30 hover:opacity-60"}`}>
                                ⭐
                            </button>
                        ))}
                    </div>
                </div>
                <Link href="/dashboard" onClick={handleSave} className="btn-primary px-8 py-3">
                    Save & Close
                </Link>
            </div>
        );
    }

    // ─── Transition ────────────────────────────────────────────────
    if (phase === "transition") {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="text-5xl mb-4">🔄</span>
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                    Get Ready!
                </h2>
                <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>Next up:</p>
                <p className="text-xl font-semibold mb-6" style={{ color: "var(--accent)" }}>
                    {sessionStretches[current]?.name || ""}
                </p>
                <span className="text-6xl font-bold tabular-nums" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                    {transitionCount}
                </span>
            </div>
        );
    }

    // ─── Active Session ────────────────────────────────────────────
    return (
        <div className="space-y-8">
            {/* Progress bar */}
            <div>
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
                        Stretch {current} of {total}
                    </span>
                    <span style={{ color: "var(--accent)" }}>{percentComplete}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--glass-bg)" }}>
                    <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentComplete}%`, background: "var(--accent)", boxShadow: "0 0 8px var(--accent-glow)" }} />
                </div>
            </div>

            {/* Current Stretch Info */}
            {currentStretch && (
                <>
                    {/* Instructions (above timer on desktop) */}
                    <div className="max-w-md mx-auto md:mx-0">
                        <ol className="space-y-2">
                            {currentStretch.instructions.map((step, i) => (
                                <li key={i} className="flex gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                    <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold"
                                        style={{ background: "var(--glass-bg-active)", color: "var(--accent)" }}>
                                        {i + 1}
                                    </span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* Timer */}
                    <div className="text-center">
                        <h2 className="text-xl font-semibold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                            {currentStretch.name}
                        </h2>
                        <span className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>
                            {currentStretch.category} • {currentStretch.difficulty}
                        </span>
                    </div>

                    <CircularTimer elapsed={elapsedSeconds} total={currentStretch.durationSeconds} />
                </>
            )}

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
                {timerState === "idle" ? (
                    <button onClick={handleStart} className="btn-primary px-10 py-3">▶ Start</button>
                ) : (
                    <>
                        <button onClick={handlePauseResume} className="btn-secondary">
                            {timerState === "running" ? "⏸ Pause" : "▶ Resume"}
                        </button>
                        <button onClick={handleSkip} className="btn-secondary">⏭ Skip</button>
                        <button onClick={() => setShowEndConfirm(true)} className="btn-ghost" style={{ color: "#f87171" }}>✕ End</button>
                    </>
                )}
            </div>

            {/* End Confirmation */}
            {showEndConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
                    <div className="glass-heavy rounded-2xl p-6 max-w-sm mx-4">
                        <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                            End Session?
                        </h3>
                        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                            You&apos;ve completed {current - 1} of {total} stretches. End now?
                        </p>
                        <div className="flex gap-3">
                            <button onClick={() => setShowEndConfirm(false)} className="flex-1 btn-secondary">Continue</button>
                            <button onClick={() => { setShowEndConfirm(false); handleEnd(); }}
                                className="flex-1 rounded-full py-2.5 text-sm font-semibold text-white cursor-pointer"
                                style={{ background: "linear-gradient(135deg, #dc2626, #ef4444)" }}>
                                End Session
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
