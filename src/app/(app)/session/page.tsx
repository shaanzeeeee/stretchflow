import SessionBuilder from "@/components/SessionBuilder";
import GuidedTimer from "@/components/GuidedTimer";

export default function SessionPage() {
    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Stretch Session
                </h1>
                <p className="text-gray-500 mt-1 dark:text-gray-400">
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
