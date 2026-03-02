"use client";

import Link from "next/link";
import { useStretchStore } from "@/store/useStretchStore";
import { stretches as allStretches } from "@/lib/data/stretches";
import NotificationBanner from "@/components/NotificationBanner";

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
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
    const completedSessions = useStretchStore((s) => s.completedSessions);
    const preferences = useStretchStore((s) => s.preferences);
    const sessionStretches = useStretchStore((s) => s.sessionStretches);

    // Calculate streak (consecutive days with at least one session)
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
            if (hasSession) {
                count++;
            } else if (i > 0) {
                break;
            }
        }
        return count;
    })();

    // Get suggested stretches based on focus categories
    const suggested = (() => {
        let pool = allStretches;
        if (preferences.focusCategories.length > 0) {
            pool = pool.filter((s) =>
                preferences.focusCategories.includes(s.category)
            );
        }
        // Shuffle and pick 3
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
    })();

    const recentSessions = completedSessions.slice(0, 5);

    return (
        <div className="space-y-8">
            {/* Notification Banner */}
            <NotificationBanner />

            {/* Greeting */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 p-6 dark:from-emerald-900/20 dark:via-green-900/10 dark:to-teal-900/10 dark:border dark:border-emerald-800/30">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {getGreeting()} 👋
                </h1>
                <p className="text-gray-600 mt-1 dark:text-gray-400">
                    Ready to stretch? Your body will thank you.
                </p>
            </div>

            {/* Streak + Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Streak Card */}
                <div className="rounded-2xl border border-gray-200 p-5 dark:border-gray-700">
                    <div className="text-3xl mb-2">🔥</div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {streak}-day streak
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {streak > 0
                            ? "Keep it going!"
                            : "Complete a session to start your streak!"}
                    </p>
                </div>

                {/* Quick Actions */}
                <Link
                    href="/session"
                    className="rounded-2xl bg-emerald-600 p-5 text-white hover:bg-emerald-700 transition-colors cursor-pointer group"
                >
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform inline-block">
                        🧘
                    </div>
                    <div className="text-lg font-semibold">Start a Stretch</div>
                    <p className="text-sm text-emerald-100 mt-1">
                        {sessionStretches.length > 0
                            ? `${sessionStretches.length} stretches ready`
                            : "Build or pick a preset"}
                    </p>
                </Link>

                <div className="grid grid-rows-2 gap-4">
                    <Link
                        href="/stretches"
                        className="rounded-2xl border border-gray-200 p-4 hover:bg-gray-50 transition-colors cursor-pointer dark:border-gray-700 dark:hover:bg-gray-800"
                    >
                        <span className="text-lg">🤸</span>
                        <div className="text-sm font-semibold text-gray-900 mt-1 dark:text-white">
                            Browse Stretches
                        </div>
                    </Link>
                    <Link
                        href="/settings"
                        className="rounded-2xl border border-gray-200 p-4 hover:bg-gray-50 transition-colors cursor-pointer dark:border-gray-700 dark:hover:bg-gray-800"
                    >
                        <span className="text-lg">🔔</span>
                        <div className="text-sm font-semibold text-gray-900 mt-1 dark:text-white">
                            {preferences.notificationEnabled
                                ? `Reminders: Every ${preferences.intervalMinutes} min`
                                : "Set Up Reminders"}
                        </div>
                    </Link>
                </div>
            </div>

            {/* Today's Suggestions */}
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 dark:text-white">
                    Suggested for You
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {suggested.map((stretch) => (
                        <Link
                            key={stretch.id}
                            href={`/stretches/${stretch.id}`}
                            className="rounded-2xl border border-gray-200 p-4 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer dark:border-gray-700 dark:hover:border-gray-600"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold capitalize text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                    {stretch.category}
                                </span>
                                <span className="text-xs text-gray-400 dark:text-gray-500">
                                    {formatDuration(stretch.durationSeconds)}
                                </span>
                            </div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                                {stretch.name}
                            </h3>
                            <p className="text-xs text-gray-500 line-clamp-2 mt-1 dark:text-gray-400">
                                {stretch.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent Sessions */}
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4 dark:text-white">
                    Recent Sessions
                </h2>
                {recentSessions.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-gray-200 py-8 text-center dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            No sessions yet. Start your first one!
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {recentSessions.map((session) => (
                            <div
                                key={session.id}
                                className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700"
                            >
                                <div>
                                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                                        {session.stretches.length} stretches
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                        {session.completedAt
                                            ? formatDate(session.completedAt)
                                            : "In progress"}{" "}
                                        • {formatDuration(session.totalDuration)}
                                    </div>
                                </div>
                                {session.rating && (
                                    <div className="text-sm">
                                        {"⭐".repeat(session.rating)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
