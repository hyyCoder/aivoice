import Link from "next/link";
import { Check } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/constants";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-cloud px-6 pb-16 pt-32 text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[.22em] text-coral">Pricing</p>
        <h1 className="mt-3 text-4xl font-black sm:text-6xl">Start clean. Scale when your studio does.</h1>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-3xl p-6 shadow-soft ${plan.featured ? "bg-ink text-white dark:bg-white dark:text-ink" : "glass"}`}>
              <h2 className="text-2xl font-semibold">{plan.name}</h2>
              <p className="mt-3 text-sm opacity-70">{plan.blurb}</p>
              <p className="mt-6 text-4xl font-black">{plan.price}</p>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-mint" /> {feature}</p>
                ))}
              </div>
              <Button asChild className="mt-7 w-full" variant={plan.featured ? "accent" : "primary"}><Link href="/register">Start plan</Link></Button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
