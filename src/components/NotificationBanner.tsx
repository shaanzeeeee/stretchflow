"use client";

import { useState, useEffect } from "react";
import {
    isNotificationSupported,
    requestNotificationPermission,
    getNotificationPermission,
} from "@/lib/notifications";

export default function NotificationBanner() {
    const [permission, setPermission] = useState<NotificationPermission | null>(null);
    const [dismissed, setDismissed] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        setPermission(getNotificationPermission());
        if (typeof window !== "undefined") {
            setDismissed(sessionStorage.getItem("notif-banner-dismissed") === "true");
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
            <div className="glass-accent rounded-xl px-4 py-3 flex items-center gap-3 mb-4">
                <span style={{ color: "var(--accent)" }}>✓</span>
                <p className="text-sm" style={{ color: "var(--accent)" }}>
                    Stretch reminders enabled!{" "}
                    <a href="/settings" className="underline font-medium">Settings</a>.
                </p>
            </div>
        );
    }

    if (permission === "denied") {
        return (
            <div className="glass rounded-xl px-4 py-3 mb-4">
                <p className="text-sm" style={{ color: "#fbbf24" }}>
                    Notifications blocked. Update your browser settings to enable stretch reminders.
                </p>
            </div>
        );
    }

    return (
        <div className="glass rounded-xl px-4 py-3 flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
                <span className="text-xl">🔔</span>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Enable stretch reminders so you never sit too long!
                </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={handleEnable} className="btn-primary text-xs px-4 py-1.5">
                    Enable
                </button>
                <button onClick={handleDismiss} className="text-lg cursor-pointer" style={{ color: "var(--text-muted)" }} aria-label="Dismiss">
                    ✕
                </button>
            </div>
        </div>
    );
}
