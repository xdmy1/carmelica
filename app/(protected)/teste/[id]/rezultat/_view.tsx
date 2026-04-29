"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/components/use-progress";
import { formatDuration } from "@/lib/utils";
import { ui, milestoneMessages, pickRandom } from "@/lib/messages-ro";
import { DOMAINS } from "@/lib/objectives";
import type { Test, Question } from "@/data/tests/types";
import { cn } from "@/lib/utils";

export function ResultsView({ test }: { test: Test }) {
  const params = useSearchParams();
  const progress = useProgress();
  const attemptId = params.get("id");

  const attempt = useMemo(() => {
    if (attemptId) {
      const found = progress.attempts.find((a) => a.id === attemptId);
      if (found) return found;
    }
    return progress.attempts.find((a) => a.testId === test.id);
  }, [progress.attempts, attemptId, test.id]);

  const [showAll, setShowAll] = useState(true);

  if (!attempt) {
    return (
      <Card>
        <p className="text-rose-ink">
          Nu am găsit rezultatul. Dă testul din nou.
        </p>
        <Button asChild variant="primary" className="mt-4">
          <Link href={`/teste/${test.id}`}>{ui.startTest}</Link>
        </Button>
      </Card>
    );
  }

  const passed = attempt.scorePct >= 0.8;
  const closeReady = attempt.scorePct >= 0.7 && !passed;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/teste"
          className="inline-flex items-center gap-1 rounded-full bg-blush-100 px-3 py-1 text-sm font-semibold text-blush-800 hover:bg-blush-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {ui.backToTests}
        </Link>
      </div>

      <Card className="!p-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-blush-600">
              <Trophy className="h-5 w-5" />
              <span className="text-sm font-bold uppercase tracking-wide">
                {test.title}
              </span>
            </div>
            <h1 className="mt-2 text-4xl font-bold text-blush-800">
              {ui.yourScore}: {Math.round(attempt.scorePct * 100)}%
            </h1>
            <p className="mt-1 text-rose-ink-soft">
              {attempt.correct} / {attempt.totalQuestions} {ui.correct} ·{" "}
              {ui.timeSpent}: {formatDuration(attempt.durationMs)}
            </p>
          </div>

          <div
            className={cn(
              "rounded-3xl p-5 text-center text-white shadow-soft",
              passed
                ? "bg-gradient-to-br from-emerald-400 to-emerald-600"
                : closeReady
                ? "bg-gradient-to-br from-amber-400 to-amber-600"
                : "bg-gradient-to-br from-blush-400 to-blush-600"
            )}
          >
            <div className="text-5xl font-bold">
              {Math.round(attempt.scorePct * 100)}%
            </div>
            <div className="mt-1 flex items-center justify-center gap-1 text-sm font-semibold uppercase tracking-wide">
              {passed ? (
                <>
                  <Sparkles className="h-4 w-4" /> {ui.ready}
                </>
              ) : closeReady ? (
                <>
                  <Heart className="h-4 w-4" /> {ui.closeReady}
                </>
              ) : (
                <>
                  <Heart className="h-4 w-4" /> {ui.keepStudying}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="my-5">
          <Progress value={Math.round(attempt.scorePct * 100)} />
        </div>

        <div className="rounded-2xl bg-blush-50 p-4 text-center text-blush-800">
          <p className="font-semibold">
            {passed
              ? pickRandom(milestoneMessages.passedTest)
              : closeReady
              ? "Aproape de 80%."
              : pickRandom(milestoneMessages.failedTest)}
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Stat
            icon={<CheckCircle2 className="h-5 w-5" />}
            label={ui.correct}
            value={attempt.correct.toString()}
            tone="success"
          />
          <Stat
            icon={<XCircle className="h-5 w-5" />}
            label={ui.incorrect}
            value={(attempt.totalQuestions - attempt.correct).toString()}
            tone="danger"
          />
          <Stat
            icon={<Clock className="h-5 w-5" />}
            label={ui.timeSpent}
            value={formatDuration(attempt.durationMs)}
            tone="default"
          />
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-xl font-bold text-blush-800">
          Pe domenii
        </h2>
        <div className="space-y-3">
          {DOMAINS.map((d) => {
            const data = attempt.byDomain[d.id] ?? { total: 0, correct: 0 };
            const pct = data.total === 0 ? 0 : data.correct / data.total;
            return (
              <div key={d.id} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-rose-ink">
                    {d.number}. {d.title}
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
                    {data.correct} / {data.total}{" "}
                    {data.total > 0 && `· ${Math.round(pct * 100)}%`}
                  </Badge>
                </div>
                <Progress value={Math.round(pct * 100)} />
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold text-blush-800">
            {ui.reviewQuestions}
          </h2>
          <button
            onClick={() => setShowAll((s) => !s)}
            className="rounded-full bg-blush-100 px-3 py-1 text-sm font-semibold text-blush-800 hover:bg-blush-200"
          >
            {showAll ? "Doar greșite" : "Toate"}
          </button>
        </div>
        <div className="space-y-4">
          {test.questions.map((q, i) => {
            const detail = attempt.details.find((d) => d.qid === q.id);
            const isCorrect = detail?.isCorrect ?? false;
            if (!showAll && isCorrect) return null;
            return (
              <QuestionReview
                key={q.id}
                index={i}
                question={q}
                chosen={detail?.chosen ?? null}
                isCorrect={isCorrect}
                timeMs={detail?.timeMs ?? 0}
              />
            );
          })}
        </div>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button asChild variant="outline" size="lg">
          <Link href="/teste">{ui.backToTests}</Link>
        </Button>
        <Button asChild variant="primary" size="lg">
          <Link href={`/teste/${test.id}`}>
            <RotateCcw className="h-4 w-4" />
            {ui.retakeTest}
          </Link>
        </Button>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "success" | "danger" | "default";
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl p-3",
        tone === "success" && "bg-emerald-50 text-emerald-800",
        tone === "danger" && "bg-rose-50 text-rose-800",
        tone === "default" && "bg-blush-50 text-blush-800"
      )}
    >
      {icon}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide opacity-80">
          {label}
        </div>
        <div className="text-xl font-bold">{value}</div>
      </div>
    </div>
  );
}

type Chosen = number | number[] | string | string[] | boolean | null | undefined;

function QuestionReview({
  index,
  question,
  chosen,
  isCorrect,
  timeMs,
}: {
  index: number;
  question: Question;
  chosen: Chosen;
  isCorrect: boolean;
  timeMs: number;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border-2 p-4",
        isCorrect
          ? "border-emerald-200 bg-emerald-50/50"
          : "border-rose-200 bg-rose-50/50"
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <Badge variant={isCorrect ? "success" : "danger"}>
          {isCorrect ? (
            <CheckCircle2 className="h-3 w-3" />
          ) : (
            <XCircle className="h-3 w-3" />
          )}
          {ui.question} {index + 1} ·{" "}
          {isCorrect ? ui.correct.replace("e", "") : ui.incorrect.replace("e", "")}
        </Badge>
        <Badge variant="muted">
          <Clock className="h-3 w-3" /> {formatDuration(timeMs)}
        </Badge>
      </div>
      <p className="font-semibold text-rose-ink">{question.question}</p>
      <div className="mt-3">
        <ChoiceSummary question={question} chosen={chosen} />
      </div>
      <div className="mt-3 rounded-xl bg-white/70 p-3 text-sm text-rose-ink">
        <span className="font-bold text-blush-800">{ui.explanation}: </span>
        {question.explanation}
      </div>
    </div>
  );
}

function ChoiceSummary({
  question,
  chosen,
}: {
  question: Question;
  chosen: Chosen;
}) {
  switch (question.type) {
    case "single": {
      const userIdx = typeof chosen === "number" ? chosen : -1;
      return (
        <ul className="space-y-1">
          {question.options.map((opt, i) => {
            const isCorrect = i === question.correct;
            const isUser = userIdx === i;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm",
                  isCorrect
                    ? "bg-emerald-100 font-semibold text-emerald-800"
                    : isUser
                    ? "bg-rose-100 text-rose-800"
                    : "text-rose-ink"
                )}
              >
                {isCorrect ? "✓ " : isUser ? "✗ " : "  "}
                {opt}
              </li>
            );
          })}
        </ul>
      );
    }
    case "multi": {
      const userArr = Array.isArray(chosen) ? (chosen as number[]) : [];
      return (
        <ul className="space-y-1">
          {question.options.map((opt, i) => {
            const isCorrect = question.correct.includes(i);
            const isUser = userArr.includes(i);
            return (
              <li
                key={i}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm",
                  isCorrect
                    ? "bg-emerald-100 font-semibold text-emerald-800"
                    : isUser
                    ? "bg-rose-100 text-rose-800"
                    : "text-rose-ink"
                )}
              >
                {isCorrect ? "✓ " : isUser ? "✗ " : "  "}
                {opt}
              </li>
            );
          })}
        </ul>
      );
    }
    case "tf": {
      const isUserTrue = chosen === true;
      const isUserFalse = chosen === false;
      return (
        <p className="text-sm text-rose-ink">
          <span className="font-semibold">{ui.correctAnswer}:</span>{" "}
          <span className="font-bold text-emerald-700">
            {question.correct ? "True" : "False"}
          </span>
          {(isUserTrue || isUserFalse) && (
            <>
              {" — "}
              <span className="font-semibold">{ui.yourAnswer}:</span>{" "}
              <span
                className={cn(
                  "font-bold",
                  chosen === question.correct
                    ? "text-emerald-700"
                    : "text-rose-700"
                )}
              >
                {chosen ? "True" : "False"}
              </span>
            </>
          )}
        </p>
      );
    }
    case "order": {
      const a = Array.isArray(chosen) ? (chosen as string[]) : [];
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <h4 className="mb-1 text-xs font-bold uppercase tracking-wide text-rose-ink-soft">
              {ui.yourAnswer}
            </h4>
            <ol className="ml-5 list-decimal text-sm text-rose-ink">
              {a.length > 0
                ? a.map((it, i) => <li key={i}>{it}</li>)
                : <li className="list-none italic text-rose-ink-soft">— niciun răspuns —</li>}
            </ol>
          </div>
          <div>
            <h4 className="mb-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
              {ui.correctAnswer}
            </h4>
            <ol className="ml-5 list-decimal text-sm font-semibold text-emerald-800">
              {question.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ol>
          </div>
        </div>
      );
    }
    case "match": {
      const a = Array.isArray(chosen) ? (chosen as string[]) : [];
      return (
        <ul className="space-y-1 text-sm">
          {question.left.map((label, i) => {
            const yourMatch = a[i] || "—";
            const correctMatch = question.right[i];
            const ok = yourMatch === correctMatch;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-lg px-3 py-1.5",
                  ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"
                )}
              >
                <span className="font-semibold">{label}</span> →{" "}
                {ok ? (
                  <strong>{correctMatch}</strong>
                ) : (
                  <>
                    <span className="line-through opacity-70">{yourMatch}</span>{" "}
                    (corect: <strong>{correctMatch}</strong>)
                  </>
                )}
              </li>
            );
          })}
        </ul>
      );
    }
  }
}
