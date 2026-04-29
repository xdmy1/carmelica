"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookHeart,
  CalendarHeart,
  ListChecks,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/components/use-progress";
import { LESSONS } from "@/data/course";
import { TESTS } from "@/data/tests";
import { DOMAINS } from "@/lib/objectives";
import { bestScores, domainMastery, readiness } from "@/lib/storage";
import { ui, dashboardTitle } from "@/lib/messages-ro";

export function DashboardView() {
  const progress = useProgress();
  const r = readiness(progress, TESTS.length);
  const best = bestScores(progress);
  const dm = domainMastery(progress);

  const lessonCompletion = LESSONS.length
    ? progress.lessonsCompleted.length / LESSONS.length
    : 0;

  // Days left until exam — Carmelica has 5 days from session start.
  const examDate =
    typeof window !== "undefined" && progress.studyStartedAt
      ? new Date(progress.studyStartedAt + 5 * 24 * 60 * 60 * 1000)
      : new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
  const daysLeft = Math.max(
    0,
    Math.ceil((examDate.getTime() - Date.now()) / (24 * 60 * 60 * 1000))
  );

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1
          className="text-4xl font-bold text-blush-700 sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {dashboardTitle}
        </h1>
        <p className="max-w-2xl text-base text-rose-ink-soft sm:text-lg">
          {ui.goalLabel}. Curs complet în engleză și 5 teste de simulare
          exact ca la Certiport.
        </p>
      </section>

      <Card className="!p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blush-600" />
              <span className="text-sm font-semibold uppercase tracking-wide text-blush-600">
                {ui.readiness}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-blush-800">
              {r.ready ? ui.readyMessage : ui.notReady}
            </h2>
            <p className="text-rose-ink-soft">
              {r.ready
                ? "Ai luat 80%+ la toate testele și pe toate domeniile."
                : `Ai trecut ${r.testsPassed} din ${r.totalTests} teste cu 80%+.`}
            </p>
          </div>
          <div className="w-full max-w-xs space-y-3">
            <Progress value={Math.round(r.meter * 100)} />
            <div className="flex items-center justify-between text-sm font-semibold">
              <span className="text-rose-ink-soft">{Math.round(r.meter * 100)}% pregătită</span>
              <Badge variant={r.ready ? "success" : "default"}>
                <CalendarHeart className="h-3 w-3" />
                {daysLeft} {ui.daysLeft}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BookHeart className="h-6 w-6 text-blush-600" />
              <CardTitle>{ui.navCourse}</CardTitle>
            </div>
            <CardDescription>
              {progress.lessonsCompleted.length} / {LESSONS.length} lecții
              finalizate
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={Math.round(lessonCompletion * 100)} />
            <Button asChild variant="primary" className="w-full">
              <Link href="/curs">
                {progress.lessonsCompleted.length > 0
                  ? ui.continueLesson
                  : ui.startCourse}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ListChecks className="h-6 w-6 text-blush-600" />
              <CardTitle>{ui.navTests}</CardTitle>
            </div>
            <CardDescription>
              {Object.keys(best).length} / {TESTS.length} teste încercate
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress
              value={Math.round((Object.keys(best).length / TESTS.length) * 100)}
            />
            <Button asChild variant="primary" className="w-full">
              <Link href="/teste">
                {ui.takeTest}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-blush-600" />
              <CardTitle>{ui.navStats}</CardTitle>
            </div>
            <CardDescription>{ui.bestOverall}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-bold text-blush-700">
              {progress.attempts.length
                ? Math.round(
                    Math.max(...progress.attempts.map((a) => a.scorePct)) *
                      100
                  )
                : 0}
              %
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/statistici">
                {ui.viewStats}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-blush-800">{ui.topicMastery}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d) => {
            const data = dm[d.id] ?? { total: 0, correct: 0 };
            const pct = data.total === 0 ? 0 : data.correct / data.total;
            return (
              <Card key={d.id}>
                <CardHeader>
                  <CardTitle className="text-base">
                    {d.number}. {d.title}
                  </CardTitle>
                  <CardDescription className="text-xs">{d.blurb}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Progress value={Math.round(pct * 100)} />
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-rose-ink-soft">
                      {data.correct} / {data.total} corecte
                    </span>
                    <Badge
                      variant={
                        data.total === 0
                          ? "muted"
                          : pct >= 0.8
                          ? "success"
                          : pct >= 0.6
                          ? "warning"
                          : "danger"
                      }
                    >
                      {data.total === 0 ? "—" : `${Math.round(pct * 100)}%`}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
