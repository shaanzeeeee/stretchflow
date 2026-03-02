import { stretches } from "@/lib/data/stretches";
import type { StretchCategory } from "@/lib/types";

// ─── Random stretch suggestion ─────────────────────────────────────────
export function getRandomStretchSuggestion(
    categories?: StretchCategory[]
): (typeof stretches)[number] {
    let pool = stretches;
    if (categories && categories.length > 0) {
        pool = stretches.filter((s) => categories.includes(s.category));
    }
    if (pool.length === 0) pool = stretches;
    return pool[Math.floor(Math.random() * pool.length)];
}

// ─── Motivational messages ──────────────────────────────────────────────
const MOTIVATIONAL_MESSAGES = [
    "Your back will thank you!",
    "2-minute stretch, 2-hour focus boost.",
    "Flexibility is freedom. Let's go!",
    "Sitting is the new smoking — stand up and stretch!",
    "A little movement goes a long way.",
    "Your muscles are calling. Pick up!",
    "Stretch now, feel great later.",
    "Take a breath, take a stretch.",
    "Small breaks, big results.",
    "Your body does so much for you. Give it a stretch!",
    "Time to reset and recharge.",
    "Don't just sit there — move!",
    "Future you will be grateful for this stretch.",
    "Tight shoulders? Not for long!",
    "Stretch break = brain break = better work.",
    "3 stretches a day keeps the stiffness away.",
    "You deserve this break.",
    "Loosen up, lighten up!",
    "Even a 30-second stretch makes a difference.",
    "Stand tall, stretch far, shine bright.",
    "Motion is medicine.",
    "Your spine just sighed in relief.",
];

export function getMotivationalMessage(): string {
    return MOTIVATIONAL_MESSAGES[
        Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)
    ];
}

// ─── Build notification ─────────────────────────────────────────────────
export function buildNotification(focusCategories?: StretchCategory[]) {
    const suggestion = getRandomStretchSuggestion(focusCategories);
    const message = getMotivationalMessage();

    return {
        title: "🧘 Time to Stretch!",
        body: `${message}\n\nTry: ${suggestion.name} (${suggestion.category})`,
        icon: "/icon-192.png",
        stretchId: suggestion.id,
        actions: [
            { action: "start", title: "Start Now" },
            { action: "snooze", title: "Snooze 10 min" },
        ],
    };
}

// ─── Quiet hours check ──────────────────────────────────────────────────
export function isQuietHours(start: string, end: string): boolean {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [startH, startM] = start.split(":").map(Number);
    const [endH, endM] = end.split(":").map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    if (startMinutes <= endMinutes) {
        // Same day: e.g., 22:00 - 23:00
        return currentMinutes >= startMinutes && currentMinutes < endMinutes;
    } else {
        // Overnight: e.g., 22:00 - 07:00
        return currentMinutes >= startMinutes || currentMinutes < endMinutes;
    }
}
