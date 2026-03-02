import NotificationSettings from "@/components/NotificationSettings";

export default function SettingsPage() {
    return (
        <div className="max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Settings
                </h1>
                <p className="text-gray-500 mt-1 dark:text-gray-400">
                    Manage your notification preferences and profile.
                </p>
            </div>

            <div className="space-y-10">
                <NotificationSettings />

                {/* Future: Profile section, theme toggle, etc. */}
                <div className="rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700">
                    <p className="text-sm text-gray-400 dark:text-gray-500">
                        More settings coming soon — theme, profile, data export.
                    </p>
                </div>
            </div>
        </div>
    );
}
