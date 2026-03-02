import NotificationSettings from "@/components/NotificationSettings";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
    return (
        <div className="max-w-2xl">
            {/* Background */}
            <div className="bg-page bg-cosmic" />

            <div className="mb-8">
                <h1
                    className="text-3xl font-bold"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}
                >
                    Settings
                </h1>
                <p className="mt-1" style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
                    Manage your notification preferences and profile.
                </p>
            </div>

            <div className="space-y-10">
                <NotificationSettings />
                <div className="glass rounded-xl px-4 py-3">
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        More settings coming soon — theme, profile, data export.
                    </p>
                </div>
            </div>
        </div>
    );
}
