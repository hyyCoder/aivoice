import Link from "next/link";
import { Activity, Clock, Cpu, Database, FileAudio, Upload } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

const stats = [
  ["Enhanced hours", "128.4", Activity],
  ["Queue latency", "38s", Clock],
  ["AI quality score", "97%", Cpu],
  ["Storage used", "42 GB", Database]
];

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-cloud px-6 pb-16 pt-32 text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[.22em] text-electric">Creator Console</p>
            <h1 className="mt-3 text-4xl font-black sm:text-6xl">Production dashboard</h1>
          </div>
          <Button asChild><Link href="/upload"><Upload className="h-4 w-4" /> New enhancement</Link></Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([label, value, Icon]) => (
            <article key={label as string} className="glass rounded-3xl p-6 shadow-soft">
              <Icon className="h-6 w-6 text-coral" />
              <p className="mt-5 text-sm text-ink/60 dark:text-cloud/60">{label as string}</p>
              <h2 className="mt-1 text-3xl font-black">{value as string}</h2>
            </article>
          ))}
        </div>
        <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_.7fr]">
          <div className="glass rounded-3xl p-6 shadow-soft">
            <h2 className="text-2xl font-semibold">Recent projects</h2>
            <div className="mt-5 space-y-3">
              {["Creator interview cleanup", "Gaming stream highlight", "Podcast episode 42", "Course voiceover repair"].map((name, index) => (
                <div key={name} className="flex items-center justify-between rounded-2xl bg-white/70 p-4 dark:bg-white/5">
                  <span className="flex items-center gap-3"><FileAudio className="h-5 w-5 text-electric" /> {name}</span>
                  <span className="text-sm text-ink/55 dark:text-cloud/55">{index === 0 ? "Rendering" : "Enhanced"}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-3xl p-6 shadow-soft">
            <h2 className="text-2xl font-semibold">Usage alerts</h2>
            <p className="mt-4 text-sm leading-6 text-ink/65 dark:text-cloud/65">Notifications, subscription metering, export events, and processing failures are modeled in Prisma and ready for email, webhook, or in-app delivery.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
