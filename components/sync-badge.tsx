"use client";

import { Cloud, CloudOff, HardDrive, RefreshCw } from "lucide-react";
import { useSyncStatus } from "./use-progress";
import { cn } from "@/lib/utils";

export function SyncBadge() {
  const status = useSyncStatus();

  const map = {
    idle: {
      icon: Cloud,
      label: "Sincronizare",
      tone: "muted",
      title: "Așteaptă...",
    },
    syncing: {
      icon: RefreshCw,
      label: "Se sincronizează",
      tone: "muted",
      title: "Salvez datele pe server",
      animate: true,
    },
    ok: {
      icon: Cloud,
      label: "Sincronizat",
      tone: "ok",
      title: "Datele sunt salvate pe server și se văd pe orice device",
    },
    offline: {
      icon: CloudOff,
      label: "Offline",
      tone: "warn",
      title: "Server inaccesibil — datele se păstrează local",
    },
    "local-only": {
      icon: HardDrive,
      label: "Doar local",
      tone: "warn",
      title:
        "Backend-ul nu e configurat. Datele se salvează doar pe acest device. Configurează Upstash Redis pe Vercel pentru sync cross-device.",
    },
  } as const;

  const cfg = map[status];
  const Icon = cfg.icon;

  return (
    <div
      title={cfg.title}
      className={cn(
        "hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold sm:inline-flex",
        cfg.tone === "ok" && "bg-emerald-100 text-emerald-700",
        cfg.tone === "warn" && "bg-amber-100 text-amber-800",
        cfg.tone === "muted" && "bg-blush-100 text-blush-700"
      )}
    >
      <Icon
        className={cn(
          "h-3.5 w-3.5",
          "animate" in cfg && cfg.animate && "animate-spin"
        )}
      />
      {cfg.label}
    </div>
  );
}
