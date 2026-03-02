import { z } from "zod";

// ─── Enums ────────────────────────────────────────────────────────────
export const StretchCategory = z.enum([
    "neck",
    "shoulders",
    "back",
    "hips",
    "legs",
    "wrists",
    "full-body",
]);
export type StretchCategory = z.infer<typeof StretchCategory>;

export const Difficulty = z.enum(["beginner", "intermediate", "advanced"]);
export type Difficulty = z.infer<typeof Difficulty>;

export const SessionLength = z.enum(["short", "medium", "long"]);
export type SessionLength = z.infer<typeof SessionLength>;

export const NotificationInterval = z.union([
    z.literal(30),
    z.literal(45),
    z.literal(60),
    z.literal(90),
    z.literal(120),
]);
export type NotificationInterval = z.infer<typeof NotificationInterval>;

// ─── Stretch ──────────────────────────────────────────────────────────
export const StretchSchema = z.object({
    id: z.string(),
    name: z.string().min(1),
    description: z.string(),
    category: StretchCategory,
    difficulty: Difficulty,
    durationSeconds: z.number().int().positive(),
    imageUrl: z.string().url().optional(),
    instructions: z.array(z.string()).min(1),
    musclesTargeted: z.array(z.string()).min(1),
});
export type Stretch = z.infer<typeof StretchSchema>;

// ─── Stretch Session ──────────────────────────────────────────────────
export const StretchSessionSchema = z.object({
    id: z.string(),
    stretches: z.array(StretchSchema),
    totalDuration: z.number().int().nonnegative(),
    completedAt: z.string().datetime().optional(),
    rating: z.number().int().min(1).max(5).optional(),
});
export type StretchSession = z.infer<typeof StretchSessionSchema>;

// ─── User Preferences ────────────────────────────────────────────────
export const UserPreferencesSchema = z.object({
    notificationEnabled: z.boolean(),
    intervalMinutes: NotificationInterval,
    focusCategories: z.array(StretchCategory),
    quietHoursStart: z.string().regex(/^\d{2}:\d{2}$/), // "22:00"
    quietHoursEnd: z.string().regex(/^\d{2}:\d{2}$/),   // "07:00"
    difficulty: Difficulty,
    sessionLength: SessionLength,
});
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

// ─── Notification Payload ─────────────────────────────────────────────
export const NotificationPayloadSchema = z.object({
    title: z.string(),
    body: z.string(),
    icon: z.string().optional(),
    stretchId: z.string().optional(),
    scheduledAt: z.string().datetime(),
});
export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>;

// ─── Timer State ──────────────────────────────────────────────────────
export const TimerState = z.enum(["idle", "running", "paused"]);
export type TimerState = z.infer<typeof TimerState>;

// ─── Defaults ─────────────────────────────────────────────────────────
export const DEFAULT_PREFERENCES: UserPreferences = {
    notificationEnabled: false,
    intervalMinutes: 60,
    focusCategories: [],
    quietHoursStart: "22:00",
    quietHoursEnd: "07:00",
    difficulty: "beginner",
    sessionLength: "medium",
};
