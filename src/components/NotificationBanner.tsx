"use client";

import { useState, useEffect } from "react";
import {
    isNotificationSupported,
    requestNotificationPermission,
    getNotificationPermission,
} from "@/lib/notifications";

export default function NotificationBanner() {
    const [permission, setPermission] = useState<NotificationPermission | null>(
        null
    );
    const [dismissed, setDismissed] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        setPermission(getNotificationPermission());
        // Check if previously dismissed
        if (typeof window !== "undefined") {
            setDismissed(
                sessionStorage.getItem("notif-banner-dismissed") === "true"
            );
        }
    }, []);

    if (!isNotificationSupported()) return null;
    if (permission === "granted") return null;
    if (dismissed) return null;

    const handleEnable = async () => {
        const result = await requestNotificationPermission();
        setPermission(result);
        if (result === "granted") {
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 3000);
        }
    };

    const handleDismiss = () => {
        setDismissed(true);
        sessionStorage.setItem("notif-banner-dismissed", "true");
    };

    if (showSuccess) {
        return (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-3 dark:bg-emerald-900/20 dark:border-emerald-800">
                <span className="text-emerald-600 dark:text-emerald-400">✓</span>
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    Stretch reminders enabled! Configure your schedule in{" "}
                    <a
                        href="/settings"
                        className="underline font-medium hover:text-emerald-800 dark:hover:text-emerald-200"
                    >
                        Settings
                    </a>
                    .
                </p>
            </div>
        );
    }

    if (permission === "denied") {
        return (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 dark:bg-amber-900/20 dark:border-amber-800">
                <p className="text-sm text-amber-700 dark:text-amber-300">
                    Notifications were blocked. To enable stretch reminders, update your
                    browser notification permissions for this site.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 flex items-center justify-between gap-4 dark:bg-blue-900/20 dark:border-blue-800">
            <div className="flex items-center gap-3">
                <span className="text-xl">🔔</span>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                    Enable stretch reminders so you never sit too long!
                </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                <button
                    onClick={handleEnable}
                    className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
                >
                    Enable Reminders
                </button>
                <button
                    onClick={handleDismiss}
                    className="text-blue-400 hover:text-blue-600 text-lg cursor-pointer dark:text-blue-500 dark:hover:text-blue-300"
                    aria-label="Dismiss"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
