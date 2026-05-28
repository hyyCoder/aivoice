import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white/60 px-6 py-10 text-ink dark:border-white/10 dark:bg-white/5 dark:text-cloud">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-black"><Sparkles className="h-5 w-5 text-electric" /> Soniq AI</div>
          <p className="mt-2 max-w-xl text-sm text-ink/60 dark:text-cloud/60">AI audio and video voice enhancement for creators, teams, and platforms.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-ink/65 dark:text-cloud/65">
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/api-docs">API Docs</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
