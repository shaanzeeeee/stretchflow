import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
    Stretch,
    StretchCategory,
    StretchSession,
    Difficulty,
    TimerState,
    UserPreferences,
} from "@/lib/types";
import { DEFAULT_PREFERENCES } from "@/lib/types";
import { stretches as allStretches } from "@/lib/data/stretches";

// ─── Stretch Library Slice ────────────────────────────────────────────
interface StretchLibrarySlice {
    allStretches: Stretch[];
    activeCategories: StretchCategory[];
    activeDifficulty: Difficulty | null;
    searchQuery: string;
    toggleCategory: (cat: StretchCategory) => void;
    setAllCategories: (selected: boolean) => void;
    setDifficulty: (d: Difficulty | null) => void;
    setSearchQuery: (q: string) => void;
}

// ─── Session Slice ────────────────────────────────────────────────────
interface SessionSlice {
    sessionStretches: Stretch[];
    currentIndex: number;
    timerState: TimerState;
    elapsedSeconds: number;
    addStretchToSession: (stretch: Stretch) => void;
    removeStretchFromSession: (stretchId: string) => void;
    reorderSession: (from: number, to: number) => void;
    clearSession: () => void;
    setTimerState: (state: TimerState) => void;
    setCurrentIndex: (index: number) => void;
    setElapsedSeconds: (seconds: number) => void;
    nextStretch: () => void;
    completedSessions: StretchSession[];
    saveCompletedSession: (session: StretchSession) => void;
}

// ─── Preferences Slice ────────────────────────────────────────────────
interface PreferencesSlice {
    preferences: UserPreferences;
    updatePreferences: (partial: Partial<UserPreferences>) => void;
    resetPreferences: () => void;
}

// ─── Combined Store ───────────────────────────────────────────────────
type StoreState = StretchLibrarySlice & SessionSlice & PreferencesSlice;

export const useStretchStore = create<StoreState>()(
    persist(
        (set, get) => ({
            // ── Library ──────────────────────────────────────────
            allStretches,
            activeCategories: [],
            activeDifficulty: null,
            searchQuery: "",

            toggleCategory: (cat) =>
                set((s) => ({
                    activeCategories: s.activeCategories.includes(cat)
                        ? s.activeCategories.filter((c) => c !== cat)
                        : [...s.activeCategories, cat],
                })),

            setAllCategories: (selected) =>
                set({
                    activeCategories: selected
                        ? ([
                            "neck",
                            "shoulders",
                            "back",
                            "hips",
                            "legs",
                            "wrists",
                            "full-body",
                        ] as StretchCategory[])
                        : [],
                }),

            setDifficulty: (d) => set({ activeDifficulty: d }),
            setSearchQuery: (q) => set({ searchQuery: q }),

            // ── Session ──────────────────────────────────────────
            sessionStretches: [],
            currentIndex: 0,
            timerState: "idle",
            elapsedSeconds: 0,
            completedSessions: [],

            addStretchToSession: (stretch) =>
                set((s) => {
                    if (s.sessionStretches.some((st) => st.id === stretch.id)) return s;
                    return { sessionStretches: [...s.sessionStretches, stretch] };
                }),

            removeStretchFromSession: (stretchId) =>
                set((s) => ({
                    sessionStretches: s.sessionStretches.filter(
                        (st) => st.id !== stretchId
                    ),
                })),

            reorderSession: (from, to) =>
                set((s) => {
                    const arr = [...s.sessionStretches];
                    const [moved] = arr.splice(from, 1);
                    arr.splice(to, 0, moved);
                    return { sessionStretches: arr };
                }),

            clearSession: () =>
                set({
                    sessionStretches: [],
                    currentIndex: 0,
                    timerState: "idle",
                    elapsedSeconds: 0,
                }),

            setTimerState: (state) => set({ timerState: state }),
            setCurrentIndex: (index) => set({ currentIndex: index }),
            setElapsedSeconds: (seconds) => set({ elapsedSeconds: seconds }),

            nextStretch: () =>
                set((s) => {
                    const next = s.currentIndex + 1;
                    if (next >= s.sessionStretches.length) {
                        return { timerState: "idle" };
                    }
                    return { currentIndex: next, elapsedSeconds: 0 };
                }),

            saveCompletedSession: (session) =>
                set((s) => ({
                    completedSessions: [session, ...s.completedSessions].slice(0, 20),
                })),

            // ── Preferences ──────────────────────────────────────
            preferences: DEFAULT_PREFERENCES,

            updatePreferences: (partial) =>
                set((s) => ({
                    preferences: { ...s.preferences, ...partial },
                })),

            resetPreferences: () => set({ preferences: DEFAULT_PREFERENCES }),
        }),
        {
            name: "stretchflow-storage",
            partialize: (state) => ({
                sessionStretches: state.sessionStretches,
                completedSessions: state.completedSessions,
                preferences: state.preferences,
            }),
        }
    )
);

// ─── Selector Hooks ───────────────────────────────────────────────────
import { useShallow } from "zustand/react/shallow";
import { useMemo } from "react";

/**
 * Returns filtered stretches using stable memoization.
 * The inputs are primitives/stable refs so useMemo works correctly.
 */
export function useFilteredStretches(): Stretch[] {
    const allStretches = useStretchStore((s) => s.allStretches);
    const activeCategories = useStretchStore(
        useShallow((s) => s.activeCategories)
    );
    const activeDifficulty = useStretchStore((s) => s.activeDifficulty);
    const searchQuery = useStretchStore((s) => s.searchQuery);

    return useMemo(() => {
        let result = allStretches;

        if (activeCategories.length > 0) {
            result = result.filter((st) =>
                activeCategories.includes(st.category)
            );
        }

        if (activeDifficulty) {
            result = result.filter(
                (st) => st.difficulty === activeDifficulty
            );
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (st) =>
                    st.name.toLowerCase().includes(q) ||
                    st.description.toLowerCase().includes(q) ||
                    st.musclesTargeted.some((m) =>
                        m.toLowerCase().includes(q)
                    )
            );
        }

        return result;
    }, [allStretches, activeCategories, activeDifficulty, searchQuery]);
}

export const useCurrentStretch = () => {
    const sessionStretches = useStretchStore(
        useShallow((s) => s.sessionStretches)
    );
    const currentIndex = useStretchStore((s) => s.currentIndex);

    return useMemo(
        () =>
            sessionStretches.length > 0
                ? sessionStretches[currentIndex] ?? null
                : null,
        [sessionStretches, currentIndex]
    );
};

export function useSessionProgress() {
    const total = useStretchStore((s) => s.sessionStretches.length);
    const currentIndex = useStretchStore((s) => s.currentIndex);

    return useMemo(
        () => ({
            current: currentIndex + 1,
            total,
            percentComplete:
                total > 0
                    ? Math.round(((currentIndex + 1) / total) * 100)
                    : 0,
        }),
        [currentIndex, total]
    );
}

