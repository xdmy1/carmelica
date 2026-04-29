"use client";

import { DOMAINS } from "./objectives";

/** Single source of truth for persisted progress. */
export type Attempt = {
  id: string;
  testId: string;
  startedAt: number;
  finishedAt: number;
  durationMs: number;
  totalQuestions: number;
  correct: number;
  scorePct: number;
  byDomain: Record<string, { total: number; correct: number }>;
  /** Per question: { qid, chosen, isCorrect, timeMs } */
  details: Array<{
    qid: string;
    chosen: number | number[] | string | string[] | boolean | null;
    isCorrect: boolean;
    flagged: boolean;
    timeMs: number;
  }>;
};

export type ProgressData = {
  lessonsCompleted: string[]; // lesson ids
  attempts: Attempt[];
  studyStartedAt: number | null;
  totalStudyMs: number;
};

const KEY = "carmelica.progress.v1";

const empty: ProgressData = {
  lessonsCompleted: [],
  attempts: [],
  studyStartedAt: null,
  totalStudyMs: 0,
};

export function loadProgress(): ProgressData {
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      lessonsCompleted: Array.isArray(parsed.lessonsCompleted)
        ? parsed.lessonsCompleted
        : [],
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      studyStartedAt: parsed.studyStartedAt ?? null,
      totalStudyMs: parsed.totalStudyMs ?? 0,
    };
  } catch {
    return empty;
  }
}

export function saveProgress(data: ProgressData) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
  // Notify listeners in same tab
  window.dispatchEvent(new CustomEvent("carmelica:progress"));
  // Push to server in the background (no await, no errors thrown)
  pushToServerDebounced(data);
}

/** Combine local + remote progress into a single dataset. */
export function mergeProgress(
  a: ProgressData,
  b: ProgressData | null
): ProgressData {
  if (!b) return a;
  const seen = new Set<string>();
  const allAttempts: Attempt[] = [];
  for (const at of [...a.attempts, ...b.attempts]) {
    if (seen.has(at.id)) continue;
    seen.add(at.id);
    allAttempts.push(at);
  }
  allAttempts.sort((x, y) => y.finishedAt - x.finishedAt);

  const lessons = new Set([...a.lessonsCompleted, ...b.lessonsCompleted]);
  const startedAt =
    a.studyStartedAt && b.studyStartedAt
      ? Math.min(a.studyStartedAt, b.studyStartedAt)
      : a.studyStartedAt ?? b.studyStartedAt ?? null;
  return {
    attempts: allAttempts,
    lessonsCompleted: Array.from(lessons),
    studyStartedAt: startedAt,
    totalStudyMs: Math.max(a.totalStudyMs, b.totalStudyMs),
  };
}

let pushTimer: number | null = null;
let lastSyncStatus: "idle" | "syncing" | "ok" | "offline" | "local-only" =
  "idle";

export function getSyncStatus() {
  return lastSyncStatus;
}

function setSyncStatus(s: typeof lastSyncStatus) {
  lastSyncStatus = s;
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("carmelica:sync", { detail: s })
    );
  }
}

function pushToServerDebounced(data: ProgressData) {
  if (typeof window === "undefined") return;
  if (pushTimer) window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => {
    pushToServer(data);
  }, 500) as unknown as number;
}

async function pushToServer(data: ProgressData) {
  try {
    setSyncStatus("syncing");
    const res = await fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      setSyncStatus("offline");
      return;
    }
    if (json?.configured === false) {
      setSyncStatus("local-only");
      return;
    }
    setSyncStatus("ok");
  } catch {
    setSyncStatus("offline");
  }
}

/** Pull from server, merge into local, persist merged. Returns merged data. */
export async function pullFromServer(): Promise<ProgressData> {
  const local = loadProgress();
  try {
    setSyncStatus("syncing");
    const res = await fetch("/api/progress", { cache: "no-store" });
    if (!res.ok) {
      setSyncStatus("offline");
      return local;
    }
    const json = await res.json();
    if (json?.configured === false) {
      setSyncStatus("local-only");
      return local;
    }
    const remote: ProgressData | null = json?.data ?? null;
    const merged = mergeProgress(local, remote);
    // Save merged locally + push merged back to server (only if different)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(KEY, JSON.stringify(merged));
      window.dispatchEvent(new CustomEvent("carmelica:progress"));
    }
    if (
      remote === null ||
      JSON.stringify(remote) !== JSON.stringify(merged)
    ) {
      pushToServer(merged);
    } else {
      setSyncStatus("ok");
    }
    return merged;
  } catch {
    setSyncStatus("offline");
    return local;
  }
}

export function recordAttempt(a: Attempt) {
  const p = loadProgress();
  p.attempts = [a, ...p.attempts];
  if (!p.studyStartedAt) p.studyStartedAt = Date.now();
  p.totalStudyMs += a.durationMs;
  saveProgress(p);
}

export function markLessonComplete(lessonId: string) {
  const p = loadProgress();
  if (!p.lessonsCompleted.includes(lessonId)) {
    p.lessonsCompleted.push(lessonId);
  }
  if (!p.studyStartedAt) p.studyStartedAt = Date.now();
  saveProgress(p);
}

export function unmarkLessonComplete(lessonId: string) {
  const p = loadProgress();
  p.lessonsCompleted = p.lessonsCompleted.filter((l) => l !== lessonId);
  saveProgress(p);
}

export function resetProgress() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("carmelica:progress"));
}

/** Best score per testId. */
export function bestScores(p: ProgressData) {
  const map: Record<string, { score: number; attempts: number; lastAt: number }> = {};
  for (const a of p.attempts) {
    const cur = map[a.testId];
    if (!cur || a.scorePct > cur.score) {
      map[a.testId] = {
        score: a.scorePct,
        attempts: (cur?.attempts ?? 0) + 1,
        lastAt: Math.max(cur?.lastAt ?? 0, a.finishedAt),
      };
    } else {
      cur.attempts += 1;
      cur.lastAt = Math.max(cur.lastAt, a.finishedAt);
    }
  }
  return map;
}

/** Aggregate domain mastery across all attempts. */
export function domainMastery(p: ProgressData) {
  const totals: Record<string, { total: number; correct: number }> = {};
  for (const d of DOMAINS) {
    totals[d.id] = { total: 0, correct: 0 };
  }
  for (const a of p.attempts) {
    for (const [domainId, agg] of Object.entries(a.byDomain)) {
      if (!totals[domainId]) totals[domainId] = { total: 0, correct: 0 };
      totals[domainId].total += agg.total;
      totals[domainId].correct += agg.correct;
    }
  }
  return totals;
}

/** Readiness: 80%+ on every test (best attempt) AND every domain ≥ 80%. */
export function readiness(p: ProgressData, totalTests: number) {
  const best = bestScores(p);
  const testsPassed = Object.values(best).filter((b) => b.score >= 0.8).length;
  const testsCovered = Object.keys(best).length;
  const dom = domainMastery(p);
  const domainPcts = Object.values(dom).map((d) =>
    d.total === 0 ? 0 : d.correct / d.total
  );
  const allDomainsOk = domainPcts.length > 0 && domainPcts.every((v) => v >= 0.8);
  const minDomainPct = domainPcts.length ? Math.min(...domainPcts) : 0;
  const ready =
    testsPassed === totalTests && testsCovered === totalTests && allDomainsOk;
  // Composite progress estimate (0..1) for the meter
  const meter =
    (testsPassed / totalTests) * 0.6 +
    (domainPcts.length
      ? domainPcts.reduce((s, v) => s + v, 0) / domainPcts.length
      : 0) *
      0.4;
  return {
    ready,
    testsPassed,
    testsCovered,
    totalTests,
    minDomainPct,
    meter: Math.max(0, Math.min(1, meter)),
  };
}
