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

const DIFFICULTIES: { value: Difficulty | "all"; label: string }[] = [
    { value: "all", label: "All Levels" },
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
];

interface CategoryFilterProps {
    stretchCounts: Record<StretchCategory, number>;
}

export default function CategoryFilter({ stretchCounts }: CategoryFilterProps) {
    const activeCategories = useStretchStore((s) => s.activeCategories);
    const activeDifficulty = useStretchStore((s) => s.activeDifficulty);
    const toggleCategory = useStretchStore((s) => s.toggleCategory);
    const setAllCategories = useStretchStore((s) => s.setAllCategories);
    const setDifficulty = useStretchStore((s) => s.setDifficulty);
    const searchQuery = useStretchStore((s) => s.searchQuery);
    const setSearchQuery = useStretchStore((s) => s.setSearchQuery);

    const allSelected = activeCategories.length === CATEGORIES.length;

    return (
        <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search stretches, muscles..."
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pl-10 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    🔍
                </span>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {/* All Toggle */}
                <button
                    onClick={() => setAllCategories(!allSelected)}
                    aria-pressed={allSelected}
                    className={`group flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all duration-150 cursor-pointer ${allSelected
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-500"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600"
                        }`}
                >
                    <span className="text-lg">✨</span>
                    <div>
                        <div>All Categories</div>
                    </div>
                </button>

                {CATEGORIES.map((cat) => {
                    const isActive = activeCategories.includes(cat.value);
                    const count = stretchCounts[cat.value] || 0;
                    return (
                        <button
                            key={cat.value}
                            onClick={() => toggleCategory(cat.value)}
                            aria-pressed={isActive}
                            className={`group flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all duration-150 cursor-pointer ${isActive
                                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 scale-[1.02] dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-500"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600"
                                }`}
                        >
                            <span className="text-lg">{cat.icon}</span>
                            <div className="flex-1 min-w-0">
                                <div className="truncate">{cat.label}</div>
                            </div>
                            <span
                                className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold ${isActive
                                        ? "bg-emerald-200 text-emerald-800 dark:bg-emerald-800 dark:text-emerald-200"
                                        : "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                                    }`}
                            >
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Difficulty:
                </span>
                {DIFFICULTIES.map((d) => {
                    const isActive =
                        d.value === "all"
                            ? activeDifficulty === null
                            : activeDifficulty === d.value;
                    return (
                        <button
                            key={d.value}
                            onClick={() =>
                                setDifficulty(d.value === "all" ? null : (d.value as Difficulty))
                            }
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${isActive
                                    ? "bg-emerald-600 text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                }`}
                        >
                            {d.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
