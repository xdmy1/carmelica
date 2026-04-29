import type { Lesson } from "./types";
import { M1 } from "./m1-fundamentals";
import { M2 } from "./m2-infrastructures";
import { M3 } from "./m3-hardware";
import { M4 } from "./m4-protocols";
import { M5 } from "./m5-troubleshooting";

export const LESSONS: Lesson[] = [...M1, ...M2, ...M3, ...M4, ...M5];

export function getLesson(id: string) {
  return LESSONS.find((l) => l.id === id);
}

export function lessonsByDomain(domainId: string) {
  return LESSONS.filter((l) => l.domainId === domainId);
}

export function neighbours(id: string) {
  const idx = LESSONS.findIndex((l) => l.id === id);
  return {
    prev: idx > 0 ? LESSONS[idx - 1] : null,
    next: idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null,
  };
}
