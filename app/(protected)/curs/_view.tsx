"use client";

import Link from "next/link";
import { ArrowRight, BookHeart, CheckCircle2, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/use-progress";
import { LESSONS, lessonsByDomain } from "@/data/course";
import { DOMAINS } from "@/lib/objectives";
import { ui } from "@/lib/messages-ro";

export function CourseListView() {
  const { lessonsCompleted } = useProgress();

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-blush-800 sm:text-4xl">
          <BookHeart className="mr-2 inline h-7 w-7 text-blush-600" />
          {ui.courseTitle}
        </h1>
        <p className="max-w-2xl text-rose-ink-soft">
          {ui.courseSubtitle}. Cursul este în engleză ca să se potrivească cu
          examenul real.
        </p>
      </header>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.map((d) => {
          const lessons = lessonsByDomain(d.id);
          const done = lessons.filter((l) =>
            lessonsCompleted.includes(l.id)
          ).length;
          const pct = lessons.length ? done / lessons.length : 0;
          return (
            <Card key={d.id} className="!p-5">
              <CardHeader>
                <CardTitle className="text-base">
                  {d.number}. {d.title}
                </CardTitle>
                <CardDescription className="text-xs">
                  {Math.round(d.weight * 100)}% from exam · {lessons.length} lessons
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={Math.round(pct * 100)} />
                <p className="mt-2 text-xs font-semibold text-rose-ink-soft">
                  {done} / {lessons.length} completed
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-8">
        {DOMAINS.map((d) => {
          const lessons = lessonsByDomain(d.id);
          return (
            <section key={d.id} className="space-y-3">
              <h2 className="text-xl font-bold text-blush-800">
                {d.number}. {d.title}
              </h2>
              <p className="text-sm text-rose-ink-soft">{d.blurb}</p>
              <div className="grid gap-3 md:grid-cols-2">
                {lessons.map((l) => {
                  const completed = lessonsCompleted.includes(l.id);
                  return (
                    <Card key={l.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <CardTitle className="text-lg">
                              <span className="text-blush-500">{l.number}</span>{" "}
                              {l.title}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {l.summary}
                            </CardDescription>
                          </div>
                          {completed && (
                            <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-emerald-600" />
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <Badge variant="muted">
                            <Clock className="h-3 w-3" />
                            ~{l.estimatedMinutes} min
                          </Badge>
                          <Button asChild variant="primary" size="sm">
                            <Link href={`/curs/${l.id}`}>
                              {completed ? ui.reviewLesson : ui.startLesson}
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
