"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import { stretches as allStretches } from "@/lib/data/stretches";
import NotificationBanner from "@/components/NotificationBanner";
import { useScrollReveal } from "@/lib/useScrollReveal";

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
}

function formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    return mins > 0 ? `${mins} min` : `${seconds}s`;
}

function formatDate(iso: string): string {
    const d = new Date(iso);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return d.toLocaleDateString();
}

export default function DashboardClient() {
    const ref = useScrollReveal();
    const completedSessions = useStretchStore((s) => s.completedSessions);
    const preferences = useStretchStore((s) => s.preferences);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);

    const streak = (() => {
        if (completedSessions.length === 0) return 0;
        let count = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        for (let i = 0; i < 365; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(checkDate.getDate() - i);
            const dayStr = checkDate.toISOString().slice(0, 10);
            const hasSession = completedSessions.some(
                (s) => s.completedAt && s.completedAt.slice(0, 10) === dayStr
            );
            if (hasSession) count++;
            else if (i > 0) break;
        }
        return count;
    })();

    const suggested = (() => {
        let pool = allStretches;
        if (preferences.focusCategories.length > 0) {
            pool = pool.filter((s) => preferences.focusCategories.includes(s.category));
        }
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
    })();

    const recentSessions = completedSessions.slice(0, 5);

    return (
        <div ref={ref}>
            {/* Notification Banner */}
            <NotificationBanner />

            {/* Greeting */}
            <div className="fade-up text-center mt-4 mb-8">
                <h1
                    className="text-4xl md:text-5xl tracking-wide"
                    style={{ fontFamily: "var(--font-script)", color: "var(--text-primary)" }}
                >
                    {getGreeting()}, Journey Seeker 🪷
                </h1>
            </div>

            {/* Quick Action Cards */}
            <div className="fade-up grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-4 mb-10">
                {/* Streak */}
                <div className="glass rounded-2xl p-5 flex flex-col justify-center items-start relative overflow-hidden group">
                    <div className="absolute -right-4 -top-4 opacity-10 text-6xl group-hover:scale-110 transition-transform duration-500">🌱</div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl drop-shadow-md">🌱</span>
                        <div className="text-base font-bold" style={{ color: "var(--text-primary)", textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}>
                            {streak > 0 ? "Journey Started" : "Begin Today"}
                        </div>
                    </div>
                    <div className="text-xs font-medium ml-9" style={{ color: "var(--text-secondary)" }}>
                        {streak > 0
                            ? `Begin your mindful streak today.`
                            : "Begin your mindful streak today."}
                    </div>
                </div>

                {/* Start a Stretch (Primary CTA) */}
                <Link
                    href="/session"
                    className="rounded-full p-6 flex items-center justify-between group cursor-pointer transition-all duration-300 hover:scale-[1.02] btn-primary"
                    style={{ background: "rgba(63, 63, 63, 1)", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)" }}
                >
                    <div className="relative text-left">
                        <h2
                            className="text-2xl font-bold mb-2 tracking-tight"
                            style={{ fontFamily: "var(--font-heading)" }}
                        >
                            Start a Stretch
                        </h2>
                        <p className="text-sm mb-3 font-medium opacity-90">
                            Embark on your path to tranquility.
                        </p>
                        <p className="text-xs font-medium opacity-70">
                            {sessionStretches.length > 0
                                ? `${sessionStretches.length} curated sessions ready for you.`
                                : "7 curated sessions ready for you."}
                        </p>
                    </div>

                    {/* Glowing Yoga Icon SVG from reference image */}
                    <div className="relative text-6xl ml-4 transform group-hover:scale-110 transition-transform duration-500">
                        <svg width="1em" height="1em" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 16C26.7614 16 29 13.7614 29 11C29 8.23858 26.7614 6 24 6C21.2386 6 19 8.23858 19 11C19 13.7614 21.2386 16 24 16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M31 19C31 16.5 28 14 24 14C20 14 17 16.5 17 19C17 21.5 18 26 18 26C18 31 13 36 10 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M30 42C34.9706 42 39 37.9706 39 33" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 25L14 19L27 22L33 32L32 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M18 42H38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </Link>

                {/* Quick links */}
                <div className="flex flex-col gap-3">
                    <Link href="/stretches" className="glass rounded-xl p-4 flex items-center gap-3 glass-hover cursor-pointer transition-all">
                        <span>🤸</span>
                        <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            Browse Stretches
                        </span>
                    </Link>
                    <Link href="/settings" className="glass rounded-xl p-4 flex items-center gap-3 glass-hover cursor-pointer transition-all">
                        <span>🔔</span>
                        <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            {preferences.notificationEnabled
                                ? `Reminders: Every ${preferences.intervalMinutes} min`
                                : "Set Up Reminders"}
                        </span>
                    </Link>
                </div>
            </div>

            {/* Suggested for You */}
            <div className="fade-up mb-10">
                <h2
                    className="text-lg font-semibold mb-4"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Suggested for You
                </h2>
                <div className="stagger-children grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {suggested.map((stretch) => (
                        <Link
                            key={stretch.id}
                            href={`/stretches/${stretch.id}`}
                            className="glass rounded-2xl p-4 glass-hover cursor-pointer transition-all"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="rounded-full px-2 py-0.5 text-xs font-semibold capitalize"
                                    style={{ background: "var(--glass-bg-active)", color: "var(--accent)" }}>
                                    {stretch.category}
                                </span>
                                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                                    {formatDuration(stretch.durationSeconds)}
                                </span>
                            </div>
                            <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                                {stretch.name}
                            </h3>
                            <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                                {stretch.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent Sessions */}
            <div className="fade-up">
                <h2
                    className="text-lg font-semibold mb-4"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Recent Sessions
                </h2>
                {recentSessions.length === 0 ? (
                    <div className="glass rounded-2xl py-8 text-center">
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                            Your serene journey awaits. Complete your first session to see it here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {recentSessions.map((session) => (
                            <div key={session.id} className="glass rounded-xl px-4 py-3 flex items-center justify-between">
                                <div>
                                    <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                                        {session.stretches.length} stretches
                                    </div>
                                    <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                                        {session.completedAt ? formatDate(session.completedAt) : "In progress"} • {formatDuration(session.totalDuration)}
                                    </div>
                                </div>
                                {session.rating && <div className="text-sm">{"⭐".repeat(session.rating)}</div>}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
