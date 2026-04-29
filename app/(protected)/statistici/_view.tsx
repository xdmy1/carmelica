"use client";

import {
  BarChart3,
  Clock,
  Heart,
  ListChecks,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/components/use-progress";
import { LESSONS } from "@/data/course";
import { TESTS } from "@/data/tests";
import { DOMAINS } from "@/lib/objectives";
import {
  bestScores,
  domainMastery,
  readiness,
} from "@/lib/storage";
import { formatDuration } from "@/lib/utils";
import { ui } from "@/lib/messages-ro";

export function StatsView() {
  const progress = useProgress();
  const r = readiness(progress, TESTS.length);
  const best = bestScores(progress);
  const dm = domainMastery(progress);

  const avgScore =
    progress.attempts.length === 0
      ? 0
      : progress.attempts.reduce((s, a) => s + a.scorePct, 0) /
        progress.attempts.length;
  const bestOverall =
    progress.attempts.length === 0
      ? 0
      : Math.max(...progress.attempts.map((a) => a.scorePct));

  const lessonPct =
    LESSONS.length === 0 ? 0 : progress.lessonsCompleted.length / LESSONS.length;

  // Per-subobjective mastery (so the platform tells Carmelica EXACTLY what to review)
  const subAgg: Record<string, { total: number; correct: number; title: string; domainNumber: number }> = {};
  for (const a of progress.attempts) {
    for (const d of a.details) {
      // We need to look up the question — find the test, then the question.
      const test = TESTS.find((t) => t.id === a.testId);
      const q = test?.questions.find((q) => q.id === d.qid);
      if (!q) continue;
      const domain = DOMAINS.find((dd) => dd.id === q.domainId);
      const sub = domain?.subobjectives.find((s) => s.id === q.subobjectiveId);
      const key = q.subobjectiveId;
      if (!subAgg[key]) {
        subAgg[key] = {
          total: 0,
          correct: 0,
          title: sub?.title ?? key,
          domainNumber: domain?.number ?? 0,
        };
      }
      subAgg[key].total++;
      if (d.isCorrect) subAgg[key].correct++;
    }
  }
  const subList = Object.entries(subAgg)
    .map(([id, v]) => ({
      id,
      ...v,
      pct: v.total === 0 ? 0 : v.correct / v.total,
    }))
    .sort((a, b) => a.pct - b.pct);

  const weakest = subList.filter((s) => s.pct < 0.8).slice(0, 6);
  const strongest = [...subList].reverse().filter((s) => s.pct >= 0.8).slice(0, 6);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-blush-800 sm:text-4xl">
          <BarChart3 className="mr-2 inline h-7 w-7 text-blush-600" />
          {ui.statsTitle}
        </h1>
        <p className="text-rose-ink-soft">
          Tot ce ai făcut până acum, măsurat în detaliu.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          icon={<ListChecks className="h-5 w-5" />}
          label={ui.totalAttempts}
          value={progress.attempts.length.toString()}
        />
        <StatTile
          icon={<Trophy className="h-5 w-5" />}
          label={ui.bestOverall}
          value={`${Math.round(bestOverall * 100)}%`}
          tone="primary"
        />
        <StatTile
          icon={<Sparkles className="h-5 w-5" />}
          label={ui.averageScore}
          value={`${Math.round(avgScore * 100)}%`}
        />
        <StatTile
          icon={<Clock className="h-5 w-5" />}
          label={ui.totalTimeStudied}
          value={formatDuration(progress.totalStudyMs)}
        />
      </div>

      <Card className="!p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide text-blush-600">
              <Heart className="h-4 w-4" />
              {ui.readinessLabel}
            </span>
            <h2 className="text-3xl font-bold text-blush-800">
              {r.ready ? ui.readyMessage : ui.notReady}
            </h2>
            <p className="text-rose-ink-soft">
              Teste cu 80%+: <strong>{r.testsPassed}</strong> /{" "}
              <strong>{r.totalTests}</strong>. Cel mai slab domeniu:{" "}
              <strong>{Math.round(r.minDomainPct * 100)}%</strong>.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <Progress value={Math.round(r.meter * 100)} />
            <div className="mt-2 text-right text-sm font-semibold text-rose-ink-soft">
              {Math.round(r.meter * 100)}%
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{ui.lessonsCompleted}</CardTitle>
          <CardDescription>
            {progress.lessonsCompleted.length} / {LESSONS.length} lecții
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={Math.round(lessonPct * 100)} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{ui.topicMastery}</CardTitle>
          <CardDescription>Pe domeniile oficiale Certiport</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {DOMAINS.map((d) => {
            const data = dm[d.id] ?? { total: 0, correct: 0 };
            const pct = data.total === 0 ? 0 : data.correct / data.total;
            return (
              <div key={d.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-rose-ink">
                    {d.number}. {d.title}{" "}
                    <span className="text-xs text-rose-ink-soft">
                      ({Math.round(d.weight * 100)}% from exam)
                    </span>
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
                    {data.total === 0
                      ? "—"
                      : `${data.correct}/${data.total} · ${Math.round(pct * 100)}%`}
                  </Badge>
                </div>
                <Progress value={Math.round(pct * 100)} />
              </div>
            );
          })}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{ui.weakestTopics}</CardTitle>
            <CardDescription>
              Sub-obiectivele unde scorul e încă sub 80%
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {weakest.length === 0 ? (
              <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
                Toate sub-obiectivele sunt peste 80%. te besk Carmelica 💗
              </p>
            ) : (
              weakest.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl bg-rose-50 px-3 py-2 text-sm"
                >
                  <span className="text-rose-ink">
                    <span className="font-bold text-blush-700">{s.id}</span>{" "}
                    {s.title}
                  </span>
                  <Badge variant="danger">
                    {Math.round(s.pct * 100)}%
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{ui.strongestTopics}</CardTitle>
            <CardDescription>Sub-obiectivele pe care le stăpânești</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {strongest.length === 0 ? (
              <p className="rounded-xl bg-blush-50 p-3 text-sm text-rose-ink-soft">
                Mai întâi încearcă câteva teste, ca să vedem unde strălucești.
              </p>
            ) : (
              strongest.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-sm"
                >
                  <span className="text-rose-ink">
                    <span className="font-bold text-emerald-700">{s.id}</span>{" "}
                    {s.title}
                  </span>
                  <Badge variant="success">
                    {Math.round(s.pct * 100)}%
                  </Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cel mai bun scor pe test</CardTitle>
          <CardDescription>Ai nevoie de 80%+ pe fiecare ca să fii 'gata'</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TESTS.map((t) => {
              const b = best[t.id];
              const passed = b && b.score >= 0.8;
              return (
                <div
                  key={t.id}
                  className="rounded-2xl bg-blush-50 p-3"
                >
                  <div className="text-sm font-bold text-blush-800">
                    {t.title}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-rose-ink-soft">
                      {b?.attempts ?? 0} {ui.attempts}
                    </span>
                    {b ? (
                      <Badge variant={passed ? "success" : "warning"}>
                        {Math.round(b.score * 100)}%
                      </Badge>
                    ) : (
                      <Badge variant="muted">{ui.notAttempted}</Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatTile({
  icon,
  label,
  value,
  tone = "default",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone?: "default" | "primary";
}) {
  return (
    <Card
      className={`!p-4 ${tone === "primary" ? "!bg-gradient-to-br !from-blush-100 !to-blush-200" : ""}`}
    >
      <div className="flex items-center gap-2 text-blush-700">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wide text-rose-ink-soft">
          {label}
        </span>
      </div>
      <div className="mt-1 text-3xl font-bold text-blush-800">{value}</div>
    </Card>
  );
}
