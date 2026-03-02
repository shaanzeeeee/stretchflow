import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
                404
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                This page doesn&apos;t exist — but your stretches are waiting.
            </p>
            <Link
                href="/dashboard"
                className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
            >
                Go to Dashboard
            </Link>
        </div>
    );
}
