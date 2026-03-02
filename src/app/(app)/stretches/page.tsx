import { stretches } from "@/lib/data/stretches";
import StretchGrid from "@/components/StretchGrid";

export default function StretchesPage() {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Browse Stretches
                </h1>
                <p className="text-gray-500 mt-1 dark:text-gray-400">
                    Select categories, filter by difficulty, and build your session.
                </p>
            </div>
            <StretchGrid allStretches={stretches} />
        </div>
    );
}
