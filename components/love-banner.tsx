"use client";

import { useEffect, useState } from "react";
import { loveLines } from "@/lib/messages-ro";

export function LoveBanner({ rotateMs = 8000 }: { rotateMs?: number }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(Math.floor(Math.random() * loveLines.length));
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % loveLines.length);
    }, rotateMs);
    return () => clearInterval(t);
  }, [rotateMs]);

  return (
    <div
      key={idx}
      className="text-shimmer text-center text-base sm:text-lg font-semibold"
      style={{ animation: "shimmer 4s linear infinite" }}
    >
      {loveLines[idx]}
    </div>
  );
}
