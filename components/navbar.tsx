"use client";

import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  ["Features", "/features"],
  ["Pricing", "/pricing"],
  ["Upload", "/upload"],
  ["API", "/api-docs"],
  ["Admin", "/admin"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 shadow-soft">
        <Link href="/" className="flex items-center gap-2 text-sm font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white dark:bg-white dark:text-ink">
            <Sparkles className="h-4 w-4" />
          </span>
          Soniq AI
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-4 py-2 text-sm font-medium text-ink/70 transition hover:bg-ink/5 hover:text-ink dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white">
              {label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm"><Link href="/login">Login</Link></Button>
          <Button asChild size="sm"><Link href="/dashboard">Dashboard</Link></Button>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <div className={cn("glass mx-auto mt-2 hidden max-w-7xl rounded-3xl p-4 shadow-soft md:hidden", open && "block")}>
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-sm font-semibold">
            {label}
          </Link>
        ))}
        <div className="mt-3 flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="flex-1"><Link href="/dashboard">Dashboard</Link></Button>
        </div>
      </div>
    </header>
  );
}
