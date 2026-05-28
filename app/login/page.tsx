import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-6 text-ink dark:bg-ink dark:text-cloud">
      <div className="glass w-full max-w-md rounded-3xl p-8 shadow-soft">
        <Sparkles className="h-8 w-8 text-electric" />
        <h1 className="mt-6 text-3xl font-black">Welcome back</h1>
        <p className="mt-2 text-sm text-ink/60 dark:text-cloud/60">Clerk or Firebase can be enabled through environment variables and provider wiring.</p>
        <div className="mt-6 space-y-3">
          <input className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Email" />
          <input className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Password" type="password" />
          <Button className="w-full">Login</Button>
        </div>
        <p className="mt-5 text-sm">New here? <Link className="font-semibold text-electric" href="/register">Create account</Link></p>
      </div>
    </main>
  );
}
