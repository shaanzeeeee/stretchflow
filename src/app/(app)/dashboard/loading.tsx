export default function DashboardLoading() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="h-8 w-48 bg-gray-200 rounded-lg dark:bg-gray-700" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="h-32 bg-gray-200 rounded-2xl dark:bg-gray-700"
                    />
                ))}
            </div>
        </div>
    );
}
