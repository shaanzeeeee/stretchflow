"use client";

import { useFilteredStretches } from "@/store/useStretchStore";
import { stretches as allStretches } from "@/lib/data/stretches";
import CategoryFilter from "./CategoryFilter";
import StretchCard from "./StretchCard";
import type { Stretch } from "@/lib/types";

export default function StretchGrid({ allStretches: _unused }: { allStretches: Stretch[] }) {
    const filtered = useFilteredStretches();

    return (
        <div>
            <CategoryFilter
                totalCount={allStretches.length}
                filteredCount={filtered.length}
            />
            {filtered.length === 0 ? (
                <div className="glass rounded-2xl py-12 text-center mt-4">
                    <span className="text-3xl block mb-3">🔍</span>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                        No stretches match your filters. Try adjusting your selection.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((stretch) => (
                        <StretchCard key={stretch.id} stretch={stretch} />
                    ))}
                </div>
            )}
        </div>
    );
}
