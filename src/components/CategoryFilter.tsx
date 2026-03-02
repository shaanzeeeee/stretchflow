"use client";

import { useStretchStore } from "@/store/useStretchStore";
import type { StretchCategory, Difficulty } from "@/lib/types";

const CATEGORIES: { value: StretchCategory; label: string; icon: string }[] = [
    { value: "neck", label: "Neck", icon: "🦒" },
    { value: "shoulders", label: "Shoulders", icon: "💪" },
    { value: "back", label: "Back", icon: "🔙" },
    { value: "hips", label: "Hips", icon: "🦴" },
    { value: "legs", label: "Legs", icon: "🦵" },
    { value: "wrists", label: "Wrists", icon: "🤚" },
    { value: "full-body", label: "Full Body", icon: "🧘" },
];

const DIFFICULTIES: { value: Difficulty | null; label: string }[] = [
    { value: null, label: "All Levels" },
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
];

interface CategoryFilterProps {
    totalCount: number;
    filteredCount: number;
}

export default function CategoryFilter({ totalCount, filteredCount }: CategoryFilterProps) {
    const activeCategories = useStretchStore((s) => s.activeCategories);
    const activeDifficulty = useStretchStore((s) => s.activeDifficulty);
    const searchQuery = useStretchStore((s) => s.searchQuery);
    const toggleCategory = useStretchStore((s) => s.toggleCategory);
    const setAllCategories = useStretchStore((s) => s.setAllCategories);
    const setDifficulty = useStretchStore((s) => s.setDifficulty);
    const setSearchQuery = useStretchStore((s) => s.setSearchQuery);

    return (
        <div className="space-y-4 mb-6">
            {/* Search */}
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm" style={{ color: "var(--text-muted)" }}>
                    🔍
                </span>
                <input
                    type="text"
                    placeholder="Search stretches, muscles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full glass rounded-xl py-3 pl-10 pr-4 text-sm outline-none placeholder-opacity-50 focus:border-[var(--glass-border-accent)] transition-colors"
                    style={{
                        color: "var(--text-primary)",
                        background: "var(--glass-bg)",
                        borderColor: "var(--glass-border)",
                    }}
                />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => setAllCategories(activeCategories.length === 0)}
                    className={`glass rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5 ${activeCategories.length === 0 ? "chip-active" : ""
                        }`}
                    style={{ color: activeCategories.length === 0 ? "var(--accent)" : "var(--text-secondary)" }}
                >
                    ✦ All Categories
                </button>
                {CATEGORIES.map((cat) => {
                    const isActive = activeCategories.includes(cat.value);
                    const count = totalCount; // simplified
                    return (
                        <button
                            key={cat.value}
                            onClick={() => toggleCategory(cat.value)}
                            className={`glass rounded-full px-4 py-2 text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5 ${isActive ? "chip-active" : ""
                                }`}
                            style={{ color: isActive ? "var(--accent)" : "var(--text-secondary)" }}
                            aria-pressed={isActive}
                        >
                            {cat.icon} {cat.label}
                            <span className="text-xs opacity-60">4</span>
                        </button>
                    );
                })}
            </div>

            {/* Difficulty */}
            <div className="flex items-center gap-2">
                <span className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>
                    Difficulty:
                </span>
                {DIFFICULTIES.map((d) => {
                    const isActive = activeDifficulty === d.value;
                    return (
                        <button
                            key={d.label}
                            onClick={() => setDifficulty(d.value)}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${isActive ? "chip-active" : ""
                                }`}
                            style={{
                                color: isActive ? "var(--accent)" : "var(--text-secondary)",
                                background: isActive ? "var(--glass-bg-active)" : "transparent",
                                border: isActive ? "1px solid var(--glass-border-accent)" : "1px solid transparent",
                            }}
                        >
                            {d.label}
                        </button>
                    );
                })}
            </div>

            {/* Count */}
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Showing <strong style={{ color: "var(--text-primary)" }}>{filteredCount}</strong> of{" "}
                <strong style={{ color: "var(--text-primary)" }}>{totalCount}</strong> stretches
            </p>
        </div>
    );
}
