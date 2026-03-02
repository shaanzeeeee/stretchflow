export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-6xl rounded-2xl bg-white/80 backdrop-blur-md border border-gray-200/50 px-6 py-4 flex items-center justify-between dark:bg-gray-900/80 dark:border-gray-700/50">
        <a href="/" className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          StretchFlow
        </a>
        <nav className="flex items-center gap-6">
          <a href="/about" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:text-white">
            About
          </a>
          <a
            href="/dashboard"
            className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            Get Started
          </a>
        </nav>
      </header>
      <main className="pt-24">{children}</main>
    </div>
  );
}
