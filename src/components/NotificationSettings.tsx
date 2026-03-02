"use client";

import { useEffect, useState } from "react";
import { useStretchStore } from "@/store/useStretchStore";
import type { NotificationInterval } from "@/lib/types";
import {
    isNotificationSupported,
    requestNotificationPermission,
    getNotificationPermission,
    scheduleStretchReminder,
    cancelReminders,
    sendTestNotification,
    registerServiceWorker,
} from "@/lib/notifications";

const INTERVALS: { value: NotificationInterval; label: string }[] = [
    { value: 30, label: "Every 30 min" },
    { value: 45, label: "Every 45 min" },
    { value: 60, label: "Every 60 min" },
    { value: 90, label: "Every 90 min" },
    { value: 120, label: "Every 2 hours" },
];

export default function NotificationSettings() {
    const preferences = useStretchStore((s) => s.preferences);
    const updatePreferences = useStretchStore((s) => s.updatePreferences);
    const [permission, setPermission] = useState<NotificationPermission | null>(null);
    const [testSent, setTestSent] = useState(false);

    useEffect(() => {
        setPermission(getNotificationPermission());
        registerServiceWorker();
    }, []);

    useEffect(() => {
        if (preferences.notificationEnabled && permission === "granted") {
            scheduleStretchReminder(
                preferences.intervalMinutes,
                preferences.focusCategories.length > 0 ? preferences.focusCategories : undefined,
                preferences.quietHoursStart,
                preferences.quietHoursEnd
            );
        } else {
            cancelReminders();
        }
        return () => cancelReminders();
    }, [preferences.notificationEnabled, preferences.intervalMinutes, preferences.focusCategories, preferences.quietHoursStart, preferences.quietHoursEnd, permission]);

    const handleToggle = async () => {
        if (!preferences.notificationEnabled) {
            if (permission !== "granted") {
                const result = await requestNotificationPermission();
                setPermission(result);
                if (result !== "granted") return;
            }
            updatePreferences({ notificationEnabled: true });
        } else {
            updatePreferences({ notificationEnabled: false });
            cancelReminders();
        }
    };

    const handleTest = () => {
        sendTestNotification(preferences.focusCategories.length > 0 ? preferences.focusCategories : undefined);
        setTestSent(true);
        setTimeout(() => setTestSent(false), 2000);
    };

    const supported = isNotificationSupported();

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                    Stretch Reminders
                </h2>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Get notified when it&apos;s time to stretch.
                </p>
            </div>

            {!supported && (
                <div className="glass rounded-xl px-4 py-3 text-sm" style={{ color: "#fbbf24" }}>
                    Your browser doesn&apos;t support notifications.
                </div>
            )}

            {/* Toggle */}
            <div className="glass rounded-xl px-4 py-3 flex items-center justify-between">
                <div>
                    <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Enable Reminders</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {preferences.notificationEnabled ? `Active — every ${preferences.intervalMinutes} min` : "Off"}
                    </div>
                </div>
                <button onClick={handleToggle} disabled={!supported} role="switch" aria-checked={preferences.notificationEnabled}
                    className="relative w-12 h-7 rounded-full transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
                    style={{ background: preferences.notificationEnabled ? "var(--accent)" : "var(--glass-bg)" }}>
                    <span className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform ${preferences.notificationEnabled ? "translate-x-5" : ""}`} />
                </button>
            </div>

            {preferences.notificationEnabled && (
                <>
                    {/* Interval */}
                    <div>
                        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>
                            Reminder Interval
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {INTERVALS.map((item) => (
                                <button key={item.value} onClick={() => updatePreferences({ intervalMinutes: item.value })}
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer ${preferences.intervalMinutes === item.value ? "chip-active" : ""}`}
                                    style={{
                                        color: preferences.intervalMinutes === item.value ? "var(--accent)" : "var(--text-secondary)",
                                        background: preferences.intervalMinutes === item.value ? "var(--glass-bg-active)" : "var(--glass-bg)",
                                        border: preferences.intervalMinutes === item.value ? "1px solid var(--glass-border-accent)" : "1px solid var(--glass-border)",
                                    }}>
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quiet Hours */}
                    <div>
                        <label className="text-sm font-medium mb-2 block" style={{ color: "var(--text-secondary)" }}>
                            Quiet Hours
                        </label>
                        <div className="flex items-center gap-3">
                            <input type="time" value={preferences.quietHoursStart}
                                onChange={(e) => updatePreferences({ quietHoursStart: e.target.value })}
                                className="glass rounded-lg px-3 py-2 text-sm outline-none"
                                style={{ color: "var(--text-primary)", background: "var(--glass-bg)" }} />
                            <span className="text-sm" style={{ color: "var(--text-muted)" }}>to</span>
                            <input type="time" value={preferences.quietHoursEnd}
                                onChange={(e) => updatePreferences({ quietHoursEnd: e.target.value })}
                                className="glass rounded-lg px-3 py-2 text-sm outline-none"
                                style={{ color: "var(--text-primary)", background: "var(--glass-bg)" }} />
                        </div>
                    </div>

                    {/* Test */}
                    <button onClick={handleTest} disabled={permission !== "granted"} className="btn-secondary disabled:opacity-50">
                        {testSent ? "✓ Sent!" : "🔔 Send Test"}
                    </button>
                </>
            )}

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium"
                style={{
                    background: preferences.notificationEnabled && permission === "granted" ? "var(--glass-bg-active)" : "var(--glass-bg)",
                    color: preferences.notificationEnabled && permission === "granted" ? "var(--accent)" : "var(--text-muted)",
                    border: preferences.notificationEnabled && permission === "granted" ? "1px solid var(--glass-border-accent)" : "1px solid var(--glass-border)",
                }}>
                <span className="w-2 h-2 rounded-full"
                    style={{ background: preferences.notificationEnabled && permission === "granted" ? "var(--accent)" : "var(--text-muted)" }} />
                {preferences.notificationEnabled && permission === "granted"
                    ? `Reminders active — every ${preferences.intervalMinutes} min`
                    : "Reminders off"}
            </div>
        </div>
    );
}
