"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Play, ShieldCheck, Zap } from "lucide-react";
import { AudioVisualizer } from "@/components/audio-visualizer";
import { Button } from "@/components/ui/button";
import { enhancementPipeline, featureCards, plans, useCases } from "@/lib/constants";

export function Landing() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-20 pt-32 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(69,213,255,.20),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(255,122,118,.16),transparent_30%),linear-gradient(180deg,#f7f8fb,#eef3f8)] dark:bg-[radial-gradient(circle_at_top_left,rgba(69,213,255,.14),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(255,122,118,.11),transparent_30%),linear-gradient(180deg,#0a0d14,#111827)]" />
        <div className="absolute inset-0 -z-10 bg-studio-grid bg-[size:42px_42px] opacity-30" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm font-semibold shadow-soft dark:border-white/10 dark:bg-white/10">
              <Zap className="h-4 w-4 text-electric" /> AI mastering for every creator device
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.02] tracking-normal sm:text-6xl lg:text-7xl">
              Soniq AI Voice Enhancement
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70 dark:text-cloud/70">
              Remove noise, repair damaged speech, master podcasts, clean video audio, generate transcripts, and export studio-ready files from one production workspace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg"><Link href="/upload">Enhance a file <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button asChild variant="secondary" size="lg"><Link href="/features"><Play className="h-4 w-4" /> View demo</Link></Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {useCases.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/65 px-3 py-2 text-xs font-bold dark:border-white/10 dark:bg-white/10">
                  <Icon className="h-4 w-4 text-coral" /> {label}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .1 }} className="glass rounded-[2rem] p-4 shadow-soft">
            <div className="rounded-[1.5rem] bg-ink p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/55">Before / after</p>
                  <h2 className="text-2xl font-semibold">Traffic, room echo, keyboard taps removed</h2>
                </div>
                <span className="rounded-full bg-mint px-3 py-1 text-xs font-black text-ink">98% clean</span>
              </div>
              <div className="mt-6 grid gap-4">
                <AudioVisualizer variant="before" />
                <AudioVisualizer variant="after" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[.22em] text-electric">AI demo section</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">A complete enhancement chain, not a one-filter trick.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featureCards.map(({ icon: Icon, title, text }) => (
              <article key={title} className="glass rounded-3xl p-6 shadow-soft">
                <Icon className="h-7 w-7 text-electric" />
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-cloud/65">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white dark:bg-black">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[.22em] text-mint">Pipeline</p>
            <h2 className="mt-3 text-4xl font-bold">Built for background processing at SaaS scale.</h2>
            <p className="mt-5 text-white/65">The app ships with route handlers, queue-ready job records, websocket progress, Python AI worker entrypoints, and FFmpeg command boundaries.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {enhancementPipeline.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="text-sm font-black text-electric">0{index + 1}</span>
                <p className="mt-2 font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[.22em] text-coral">Pricing</p>
              <h2 className="mt-3 text-4xl font-bold">Plans for creators, studios, and platforms.</h2>
            </div>
            <Button asChild variant="secondary"><Link href="/pricing">Compare plans</Link></Button>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className={`rounded-3xl p-6 shadow-soft ${plan.featured ? "bg-ink text-white dark:bg-white dark:text-ink" : "glass"}`}>
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-3 text-sm opacity-70">{plan.blurb}</p>
                <p className="mt-6 text-4xl font-black">{plan.price}</p>
                <div className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <p key={feature} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-mint" /> {feature}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {["Cleaner than my studio chain", "Video exports saved our channel", "The transcript and subtitle workflow is absurdly fast"].map((quote, index) => (
            <figure key={quote} className="glass rounded-3xl p-6 shadow-soft">
              <ShieldCheck className="h-6 w-6 text-mint" />
              <blockquote className="mt-5 text-xl font-semibold">“{quote}.”</blockquote>
              <figcaption className="mt-4 text-sm text-ink/60 dark:text-cloud/60">Creator team #{index + 1}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
