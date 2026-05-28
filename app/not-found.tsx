import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-6 text-ink dark:bg-ink dark:text-cloud">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-[.25em] text-coral">404</p>
        <h1 className="mt-4 text-4xl font-semibold">That studio room is empty.</h1>
        <p className="mt-4 text-sm text-ink/65 dark:text-cloud/65">The page you requested does not exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-ink">
          <Home className="h-4 w-4" /> Home
        </Link>
      </div>
    </main>
  );
}
