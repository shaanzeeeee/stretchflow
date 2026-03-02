import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <section className="w-full max-w-6xl mx-auto px-6 py-24 text-center">
                <div className="inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700 mb-6 dark:bg-emerald-900/30 dark:text-emerald-400">
                    Your body will thank you
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6 dark:text-white">
                    Stretch Smarter,
                    <br />
                    <span className="text-emerald-600">Feel Better</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 dark:text-gray-300">
                    Guided stretch sessions with smart reminders. Choose your focus area,
                    set your timer, and let StretchFlow keep you flexible throughout the
                    day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/dashboard"
                        className="rounded-full bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/25"
                    >
                        Start Stretching — Free
                    </Link>
                    <Link
                        href="/stretches"
                        className="rounded-full border border-gray-300 px-8 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        Browse Stretches
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="w-full max-w-6xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Category Selection",
                            desc: "Focus on neck, back, shoulders, hips, legs, or full body. Filter by difficulty and build custom routines.",
                            icon: "🎯",
                        },
                        {
                            title: "Smart Reminders",
                            desc: "Set stretch alerts every 30–120 minutes. Quiet hours respected. Every notification suggests a new stretch.",
                            icon: "🔔",
                        },
                        {
                            title: "Guided Timer",
                            desc: "Step-by-step instructions with an auto-advancing countdown. Just follow along and breathe.",
                            icon: "⏱️",
                        },
                    ].map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow dark:border-gray-700"
                        >
                            <div className="text-3xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2 dark:text-white">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
