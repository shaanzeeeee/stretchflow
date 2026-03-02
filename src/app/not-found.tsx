import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6" style={{ background: "var(--bg-primary)" }}>
            <span className="text-6xl mb-4">🌿</span>
            <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>
                404 — Page Not Found
            </h1>
            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                This path doesn&apos;t exist. Let&apos;s get you back on track.
            </p>
            <Link href="/dashboard" className="btn-primary px-6 py-3">
                Back to Dashboard
            </Link>
        </div>
    );
}
