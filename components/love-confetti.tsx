"use client";

import { useEffect, useState } from "react";

type Burst = {
  id: number;
  emoji: string;
  tx: number;
  ty: number;
  delay: number;
};

const HEARTS = ["💗", "💖", "💝", "🌸", "✨", "💕"];

export function LoveConfetti({ trigger }: { trigger: number }) {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    if (!trigger) return;
    const list: Burst[] = Array.from({ length: 28 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 220;
      return {
        id: trigger * 1000 + i,
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        delay: Math.random() * 0.25,
      };
    });
    setBursts(list);
    const t = setTimeout(() => setBursts([]), 2200);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 overflow-visible"
    >
      {bursts.map((b) => (
        <span
          key={b.id}
          className="absolute left-1/2 top-1/2 text-3xl"
          style={{
            // CSS custom properties for the keyframe target offsets
            ["--tx" as string]: `calc(-50% + ${b.tx}px)`,
            ["--ty" as string]: `calc(-50% + ${b.ty}px)`,
            animation: `confetti-burst 1.6s ease-out ${b.delay}s forwards`,
          }}
        >
          {b.emoji}
        </span>
      ))}
    </div>
  );
}
