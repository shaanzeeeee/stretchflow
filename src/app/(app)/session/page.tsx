import SessionBuilder from "@/components/SessionBuilder";
import GuidedTimer from "@/components/GuidedTimer";

export default function SessionPage() {
    return (
        <div className="space-y-10">
            {/* Background */}
            <div className="bg-page bg-cosmic" />

            <div>
                <h1
                    className="text-3xl font-bold"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Stretch Session
                </h1>
                <p className="mt-1" style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                    Build your session, then start the guided timer.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <SessionBuilder />
                <GuidedTimer />
            </div>
        </div>
    );
}
