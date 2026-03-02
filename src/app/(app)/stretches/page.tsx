import { stretches } from "@/lib/data/stretches";
import StretchGrid from "@/components/StretchGrid";

export default function StretchesPage() {
    return (
        <div>
            {/* Background */}
            <div className="bg-page bg-nature" />

            <div className="mb-6">
                <h1
                    className="text-3xl font-bold"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Browse Stretches
                </h1>
                <p className="mt-1" style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                    Select categories, filter by difficulty, and build your session.
                </p>
            </div>
            <StretchGrid allStretches={stretches} />
        </div>
    );
}
