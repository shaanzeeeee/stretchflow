"use client";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Something went wrong
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
                {error.message || "An unexpected error occurred."}
            </p>
            <button
                onClick={reset}
                className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
                Try again
            </button>
        </div>
    );
}
