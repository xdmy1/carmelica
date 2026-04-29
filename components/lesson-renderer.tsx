import * as React from "react";
import {
  AlertTriangle,
  HeartHandshake,
  Info,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import type { Block } from "@/data/course/types";
import { cn } from "@/lib/utils";

const calloutStyles = {
  tip: { className: "border-blush-300 bg-blush-50/80", icon: Lightbulb, label: "Dami's tip" },
  info: { className: "border-sky-300 bg-sky-50/80", icon: Info, label: "Note" },
  warn: { className: "border-amber-400 bg-amber-50/80", icon: AlertTriangle, label: "Watch out" },
  love: { className: "border-rose-300 bg-rose-50/80", icon: HeartHandshake, label: "From Dami" },
} as const;

export function LessonRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <article className="prose-pink space-y-1">
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}
    </article>
  );
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="ml-6 list-decimal space-y-1 text-rose-ink">
          {block.items.map((it, i) => (
            <li key={i} className="leading-relaxed">{it}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="my-4 overflow-x-auto rounded-2xl border border-blush-200 bg-white/60">
          <table>
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout": {
      const cfg = calloutStyles[block.variant];
      const Icon = cfg.icon;
      return (
        <div
          className={cn(
            "my-4 flex gap-3 rounded-2xl border-2 p-4 text-rose-ink",
            cfg.className
          )}
        >
          <Icon className="h-5 w-5 flex-shrink-0 text-blush-600" />
          <div>
            <div className="font-semibold text-blush-800">
              {block.title || cfg.label}
            </div>
            <p className="mt-0.5 text-sm leading-relaxed">{block.text}</p>
          </div>
        </div>
      );
    }
    case "code":
      return (
        <pre className="my-3 overflow-x-auto rounded-2xl bg-rose-ink/95 p-4 text-sm leading-relaxed text-blush-50">
          <code>{block.code}</code>
        </pre>
      );
    case "key":
      return (
        <div className="my-5 rounded-2xl border-2 border-blush-300 bg-gradient-to-br from-white to-blush-50 p-5 shadow-soft">
          <div className="mb-2 flex items-center gap-2 text-blush-700">
            <Sparkles className="h-4 w-4" />
            <span className="font-bold uppercase tracking-wide text-sm">
              {block.title}
            </span>
          </div>
          <ul className="ml-5 list-disc space-y-1 text-rose-ink">
            {block.items.map((it, i) => (
              <li key={i}>{it}</li>
            ))}
          </ul>
        </div>
      );
  }
}
