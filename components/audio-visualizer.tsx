"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

export function AudioVisualizer({ variant = "after" }: { variant?: "before" | "after" }) {
  const bars = useMemo(() => Array.from({ length: 58 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7)) * 78)), []);
  return (
    <div className="flex h-32 items-end gap-1 rounded-3xl border border-white/15 bg-ink p-4 shadow-soft dark:bg-black/30" aria-label={`${variant} audio waveform`}>
      {bars.map((height, index) => (
        <span
          key={index}
          className={cn("wave-bar w-full rounded-full", variant === "after" ? "bg-gradient-to-t from-mint to-electric" : "bg-white/30")}
          style={{ height: `${variant === "after" ? height : Math.max(10, height * 0.45)}%`, animationDelay: `${index * 28}ms` }}
        />
      ))}
    </div>
  );
}
