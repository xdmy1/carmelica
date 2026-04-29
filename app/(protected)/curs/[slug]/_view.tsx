"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LessonRenderer } from "@/components/lesson-renderer";
import { LoveConfetti } from "@/components/love-confetti";
import {
  loadProgress,
  markLessonComplete,
  unmarkLessonComplete,
} from "@/lib/storage";
import { milestoneMessages, pickRandom, ui } from "@/lib/messages-ro";
import type { Lesson } from "@/data/course/types";
import { useProgress } from "@/components/use-progress";

type LessonViewProps = {
  lesson: Lesson;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
};

export function LessonView({ lesson, prev, next }: LessonViewProps) {
  const progress = useProgress();
  const completed = progress.lessonsCompleted.includes(lesson.id);
  const [confetti, setConfetti] = useState(0);

  function toggleComplete() {
    if (completed) {
      unmarkLessonComplete(lesson.id);
      toast("Lecție scoasă din lista finalizate.");
    } else {
      markLessonComplete(lesson.id);
      toast.success(pickRandom(milestoneMessages.completedModule));
      setConfetti(Date.now());
    }
  }

  return (
    <div className="space-y-6">
      <LoveConfetti trigger={confetti} />

      <div className="flex items-center gap-2 text-sm">
        <Link
          href="/curs"
          className="inline-flex items-center gap-1 rounded-full bg-blush-100 px-3 py-1 font-semibold text-blush-800 hover:bg-blush-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {ui.backToCourse}
        </Link>
      </div>

      <header className="space-y-3">
        <div className="flex items-center gap-2 text-blush-600">
          <BookHeart className="h-5 w-5" />
          <span className="text-sm font-bold uppercase tracking-wide">
            Lesson {lesson.number}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-blush-800 sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="text-lg text-rose-ink-soft">{lesson.summary}</p>
        <div className="flex items-center gap-2">
          <Badge variant="muted">
            <Clock className="h-3 w-3" />~{lesson.estimatedMinutes} min
          </Badge>
          {completed && (
            <Badge variant="success">
              <Check className="h-3 w-3" />
              {ui.lessonCompleted}
            </Badge>
          )}
        </div>
      </header>

      <article className="glass-card !p-6 sm:!p-8">
        <LessonRenderer blocks={lesson.blocks} />

        <section className="mt-8 rounded-2xl bg-blush-50 p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-blush-800">
            Key terms ✨
          </h3>
          <dl className="grid gap-2 sm:grid-cols-2">
            {lesson.keyTerms.map((kt) => (
              <div
                key={kt.term}
                className="rounded-xl bg-white/70 p-3 text-sm shadow-sm"
              >
                <dt className="font-bold text-blush-700">{kt.term}</dt>
                <dd className="text-rose-ink">{kt.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <footer className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          onClick={toggleComplete}
          variant={completed ? "soft" : "primary"}
          size="lg"
        >
          {completed ? (
            <>
              <Check className="h-5 w-5" />
              Lecție finalizată — apasă să revii
            </>
          ) : (
            <>
              <Check className="h-5 w-5" />
              {ui.markCompleted}
            </>
          )}
        </Button>

        <div className="flex gap-2">
          {prev && (
            <Button asChild variant="outline">
              <Link href={`/curs/${prev.id}`}>
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{ui.prevLesson}</span>
              </Link>
            </Button>
          )}
          {next && (
            <Button asChild variant="primary">
              <Link href={`/curs/${next.id}`}>
                <span className="hidden sm:inline">{ui.nextLesson}</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
          {!next && (
            <Button asChild variant="primary">
              <Link href="/teste">
                <span className="hidden sm:inline">Hai la teste</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
