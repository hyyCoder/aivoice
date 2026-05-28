import { Mail } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cloud px-6 pb-16 pt-32 text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[.22em] text-electric">Contact</p>
        <h1 className="mt-3 text-4xl font-black sm:text-6xl">Talk to the Soniq team.</h1>
        <div className="glass mt-10 rounded-3xl p-6 shadow-soft">
          <input className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Work email" />
          <textarea className="mt-3 min-h-40 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Tell us about your audio workflow" />
          <Button className="mt-4"><Mail className="h-4 w-4" /> Send message</Button>
        </div>
      </div>
    </main>
  );
}
