"use client";

import { useFilteredStretches, useStretchStore } from "@/store/useStretchStore";
import type { Stretch, StretchCategory } from "@/lib/types";
import CategoryFilter from "./CategoryFilter";
import StretchCard from "./StretchCard";

interface StretchGridProps {
    allStretches: Stretch[];
}

export default function StretchGrid({ allStretches }: StretchGridProps) {
    const filtered = useFilteredStretches();

    // Count stretches per category from the full list
    const stretchCounts = allStretches.reduce(
        (acc, s) => {
            acc[s.category] = (acc[s.category] || 0) + 1;
            return acc;
        },
        {} as Record<StretchCategory, number>
    );

    return (
        <div className="space-y-6">
            <CategoryFilter stretchCounts={stretchCounts} />

            {/* Results Count */}
            <div className="text-sm text-gray-500 dark:text-gray-400">
                Showing{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                    {filtered.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                    {allStretches.length}
                </span>{" "}
                stretches
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((stretch) => (
                        <StretchCard key={stretch.id} stretch={stretch} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <span className="text-4xl mb-4">🔍</span>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 dark:text-white">
                        No stretches found
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Try adjusting your filters or search query.
                    </p>
                </div>
            )}
        </div>
    );
}
