"use client";

import { useEffect, useState } from "react";
import {
  loadProgress,
  pullFromServer,
  type ProgressData,
} from "@/lib/storage";

export function useProgress(): ProgressData {
  const [data, setData] = useState<ProgressData>(() => ({
    lessonsCompleted: [],
    attempts: [],
    studyStartedAt: null,
    totalStudyMs: 0,
  }));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadProgress());
    setHydrated(true);

    const onChange = () => setData(loadProgress());
    window.addEventListener("storage", onChange);
    window.addEventListener("carmelica:progress", onChange as EventListener);

    // Pull from server on mount and on tab becoming visible.
    pullFromServer().then((merged) => setData(merged));

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        pullFromServer().then((merged) => setData(merged));
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onVisibility);

    // Periodic refresh — every 60 seconds while the tab is visible.
    const refresh = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        pullFromServer().then((merged) => setData(merged));
      }
    }, 60000);

    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener("carmelica:progress", onChange as EventListener);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onVisibility);
      window.clearInterval(refresh);
    };
  }, []);

  return hydrated
    ? data
    : { lessonsCompleted: [], attempts: [], studyStartedAt: null, totalStudyMs: 0 };
}

export function useSyncStatus() {
  const [status, setStatus] = useState<
    "idle" | "syncing" | "ok" | "offline" | "local-only"
  >("idle");
  useEffect(() => {
    const onSync = (e: Event) => {
      const ce = e as CustomEvent<typeof status>;
      setStatus(ce.detail);
    };
    window.addEventListener("carmelica:sync", onSync as EventListener);
    return () =>
      window.removeEventListener("carmelica:sync", onSync as EventListener);
  }, []);
  return status;
}
