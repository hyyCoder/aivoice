import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-cloud px-6 text-ink dark:bg-ink dark:text-cloud">
      <div className="glass w-full max-w-md rounded-3xl p-8 shadow-soft">
        <Sparkles className="h-8 w-8 text-electric" />
        <h1 className="mt-6 text-3xl font-black">Create your studio</h1>
        <p className="mt-2 text-sm text-ink/60 dark:text-cloud/60">Provision auth, storage, billing, and API access from one account.</p>
        <div className="mt-6 space-y-3">
          <input className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Name" />
          <input className="w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-white/10" placeholder="Email" />
          <Button className="w-full">Create account</Button>
        </div>
        <p className="mt-5 text-sm">Already registered? <Link className="font-semibold text-electric" href="/login">Login</Link></p>
      </div>
    </main>
  );
}
