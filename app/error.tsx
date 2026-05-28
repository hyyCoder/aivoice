"use client";

import { RefreshCw } from "lucide-react";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-6 text-ink dark:bg-ink dark:text-cloud">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-semibold">Something clipped.</h1>
        <p className="mt-4 text-sm text-ink/65 dark:text-cloud/65">The app hit an unexpected error. Retry keeps your current route intact.</p>
        <button onClick={reset} className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink">
          <RefreshCw className="h-4 w-4" /> Retry
        </button>
      </div>
    </main>
  );
}
