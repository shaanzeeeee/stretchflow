import type { StretchCategory } from "@/lib/types";
import { buildNotification, isQuietHours } from "./notification-content";

let reminderInterval: ReturnType<typeof setInterval> | null = null;

// ─── Browser support check ────────────────────────────────────────────
export function isNotificationSupported(): boolean {
    return typeof window !== "undefined" && "Notification" in window;
}

// ─── Request permission ───────────────────────────────────────────────
export async function requestNotificationPermission(): Promise<NotificationPermission> {
    if (!isNotificationSupported()) return "denied";
    return Notification.requestPermission();
}

// ─── Get current permission ───────────────────────────────────────────
export function getNotificationPermission(): NotificationPermission | null {
    if (!isNotificationSupported()) return null;
    return Notification.permission;
}

// ─── Show a notification ──────────────────────────────────────────────
function showNotification(focusCategories?: StretchCategory[]) {
    if (!isNotificationSupported()) return;
    if (Notification.permission !== "granted") return;

    const payload = buildNotification(focusCategories);

    const notification = new Notification(payload.title, {
        body: payload.body,
        icon: payload.icon,
    });

    notification.onclick = () => {
        window.focus();
        window.location.href = payload.stretchId
            ? `/stretches/${payload.stretchId}`
            : "/session";
        notification.close();
    };
}

// ─── Schedule reminders ───────────────────────────────────────────────
export function scheduleStretchReminder(
    intervalMinutes: number,
    focusCategories?: StretchCategory[],
    quietStart?: string,
    quietEnd?: string
) {
    cancelReminders();

    const ms = intervalMinutes * 60 * 1000;

    reminderInterval = setInterval(() => {
        // Check quiet hours
        if (quietStart && quietEnd && isQuietHours(quietStart, quietEnd)) {
            return;
        }
        showNotification(focusCategories);
    }, ms);
}

// ─── Cancel reminders ─────────────────────────────────────────────────
export function cancelReminders() {
    if (reminderInterval) {
        clearInterval(reminderInterval);
        reminderInterval = null;
    }
}

// ─── Send a test notification ─────────────────────────────────────────
export function sendTestNotification(focusCategories?: StretchCategory[]) {
    showNotification(focusCategories);
}

// ─── Register service worker ──────────────────────────────────────────
export async function registerServiceWorker() {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator))
        return;
    try {
        await navigator.serviceWorker.register("/sw.js");
    } catch {
        // SW registration failed silently
    }
}
