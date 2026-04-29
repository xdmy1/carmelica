"use client";

import { useEffect, useState } from "react";

type Heart = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  hue: number;
  emoji: string;
};

const EMOJIS = ["💗", "💖", "💕", "🌸", "✨", "💝"];

export function FloatingHearts({ density = 14 }: { density?: number }) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const list: Heart[] = Array.from({ length: density }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 14 + Math.random() * 28,
      duration: 14 + Math.random() * 18,
      delay: Math.random() * 12,
      hue: 320 + Math.random() * 30,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }));
    setHearts(list);
  }, [density]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute heart-led select-none"
          style={{
            left: `${h.left}%`,
            bottom: "-10vh",
            fontSize: `${h.size}px`,
            animation: `float-up ${h.duration}s linear ${h.delay}s infinite`,
            color: `hsl(${h.hue}, 90%, 70%)`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
