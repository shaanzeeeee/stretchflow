export default function AboutPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6 dark:text-white">
                About StretchFlow
            </h1>
            <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-lg text-gray-600 dark:text-gray-300">
                    StretchFlow was built for anyone who spends long hours at a desk,
                    on a couch, or on their feet. We believe that a simple 2-minute
                    stretch break can transform your day — reducing tension, improving
                    focus, and keeping your body happy.
                </p>
                <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-4 dark:text-white">
                    How it works
                </h2>
                <ol className="space-y-4 text-gray-600 dark:text-gray-300">
                    <li>
                        <strong className="text-gray-900 dark:text-white">Choose your focus.</strong>{" "}
                        Pick the body areas you want to target — neck, back, shoulders,
                        hips, legs, or go full-body.
                    </li>
                    <li>
                        <strong className="text-gray-900 dark:text-white">Set your reminders.</strong>{" "}
                        Enable stretch alerts at your preferred interval. We&apos;ll notify
                        you with a suggested stretch when it&apos;s time.
                    </li>
                    <li>
                        <strong className="text-gray-900 dark:text-white">Follow the guided timer.</strong>{" "}
                        Our step-by-step timer walks you through each stretch with clear
                        instructions and automatic progression.
                    </li>
                </ol>
            </div>
        </div>
    );
}
