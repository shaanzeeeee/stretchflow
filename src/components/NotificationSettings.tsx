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

    // Sync reminders with preferences
    useEffect(() => {
        if (preferences.notificationEnabled && permission === "granted") {
            scheduleStretchReminder(
                preferences.intervalMinutes,
                preferences.focusCategories.length > 0
                    ? preferences.focusCategories
                    : undefined,
                preferences.quietHoursStart,
                preferences.quietHoursEnd
            );
        } else {
            cancelReminders();
        }

        return () => cancelReminders();
    }, [
        preferences.notificationEnabled,
        preferences.intervalMinutes,
        preferences.focusCategories,
        preferences.quietHoursStart,
        preferences.quietHoursEnd,
        permission,
    ]);

    const handleToggle = async () => {
        if (!preferences.notificationEnabled) {
            // Turning on
            if (permission !== "granted") {
                const result = await requestNotificationPermission();
                setPermission(result);
                if (result !== "granted") return;
            }
            updatePreferences({ notificationEnabled: true });
        } else {
            // Turning off
            updatePreferences({ notificationEnabled: false });
            cancelReminders();
        }
    };

    const handleTest = () => {
        sendTestNotification(
            preferences.focusCategories.length > 0
                ? preferences.focusCategories
                : undefined
        );
        setTestSent(true);
        setTimeout(() => setTestSent(false), 2000);
    };

    const supported = isNotificationSupported();

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Stretch Reminders
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Get notified when it&apos;s time to stretch.
                </p>
            </div>

            {!supported && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-700 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-300">
                    Your browser doesn&apos;t support notifications.
                </div>
            )}

            {/* Enable Toggle */}
            <div className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700">
                <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        Enable Reminders
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                        {preferences.notificationEnabled
                            ? `Active — every ${preferences.intervalMinutes} min`
                            : "Off"}
                    </div>
                </div>
                <button
                    onClick={handleToggle}
                    disabled={!supported}
                    className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default ${preferences.notificationEnabled
                            ? "bg-emerald-500"
                            : "bg-gray-300 dark:bg-gray-600"
                        }`}
                    role="switch"
                    aria-checked={preferences.notificationEnabled}
                >
                    <span
                        className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform ${preferences.notificationEnabled ? "translate-x-5" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Interval Picker */}
            {preferences.notificationEnabled && (
                <>
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block dark:text-gray-300">
                            Reminder Interval
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {INTERVALS.map((item) => (
                                <button
                                    key={item.value}
                                    onClick={() =>
                                        updatePreferences({ intervalMinutes: item.value })
                                    }
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${preferences.intervalMinutes === item.value
                                            ? "bg-emerald-600 text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                                        }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quiet Hours */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block dark:text-gray-300">
                            Quiet Hours (no notifications)
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                type="time"
                                value={preferences.quietHoursStart}
                                onChange={(e) =>
                                    updatePreferences({ quietHoursStart: e.target.value })
                                }
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            />
                            <span className="text-sm text-gray-400">to</span>
                            <input
                                type="time"
                                value={preferences.quietHoursEnd}
                                onChange={(e) =>
                                    updatePreferences({ quietHoursEnd: e.target.value })
                                }
                                className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            />
                        </div>
                    </div>

                    {/* Test Button */}
                    <button
                        onClick={handleTest}
                        disabled={permission !== "granted"}
                        className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        {testSent ? "✓ Notification Sent!" : "🔔 Send Test Notification"}
                    </button>
                </>
            )}

            {/* Status */}
            <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${preferences.notificationEnabled && permission === "granted"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                    }`}
            >
                <span
                    className={`w-2 h-2 rounded-full ${preferences.notificationEnabled && permission === "granted"
                            ? "bg-emerald-500"
                            : "bg-gray-400"
                        }`}
                />
                {preferences.notificationEnabled && permission === "granted"
                    ? `Reminders active — every ${preferences.intervalMinutes} min`
                    : "Reminders off"}
            </div>
        </div>
    );
}
