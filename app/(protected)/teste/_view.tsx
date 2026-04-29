"use client";

import Link from "next/link";
import { ArrowRight, Clock, ListChecks, Trophy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TESTS } from "@/data/tests";
import { useProgress } from "@/components/use-progress";
import { bestScores } from "@/lib/storage";
import { ui } from "@/lib/messages-ro";
import { EXAM_META } from "@/lib/objectives";

export function TestsListView() {
  const progress = useProgress();
  const best = bestScores(progress);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-blush-800 sm:text-4xl">
          <ListChecks className="mr-2 inline h-7 w-7 text-blush-600" />
          {ui.testsTitle}
        </h1>
        <p className="max-w-2xl text-rose-ink-soft">{ui.testsSubtitle}.</p>
        <p className="text-sm text-rose-ink-soft/80">
          Real exam: {EXAM_META.questions} questions / {EXAM_META.durationMinutes} min /{" "}
          {Math.round(EXAM_META.passingScore * 100)}% to pass — {ui.passingScore}.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {TESTS.map((t) => {
          const b = best[t.id];
          const passed = b && b.score >= 0.8;
          return (
            <Card key={t.id} className="!p-6">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-xl">{t.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {t.subtitle}
                    </CardDescription>
                  </div>
                  {b ? (
                    <Badge variant={passed ? "success" : "warning"}>
                      <Trophy className="h-3 w-3" />
                      {Math.round(b.score * 100)}%
                    </Badge>
                  ) : (
                    <Badge variant="muted">{ui.notAttempted}</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-sm text-rose-ink-soft">
                  <Badge variant="muted">
                    {t.questions.length} {ui.questions}
                  </Badge>
                  <Badge variant="muted">
                    <Clock className="h-3 w-3" />
                    {t.durationMinutes} min
                  </Badge>
                  {b && (
                    <Badge variant="muted">
                      {b.attempts} {ui.attempts}
                    </Badge>
                  )}
                </div>
                <Button asChild variant="primary" className="w-full">
                  <Link href={`/teste/${t.id}`}>
                    {b ? ui.retakeTest : ui.startTest}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
