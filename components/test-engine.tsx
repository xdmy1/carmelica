"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  GraduationCap,
  Send,
  Sparkles,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { LoveConfetti } from "@/components/love-confetti";
import { recordAttempt, type Attempt } from "@/lib/storage";
import { milestoneMessages, pickRandom, ui } from "@/lib/messages-ro";
import { cn, formatDuration, shuffle } from "@/lib/utils";
import type { Question, Test } from "@/data/tests/types";

type Answer = number | number[] | string[] | string | boolean | null;

type State = {
  current: number;
  answers: Record<string, Answer>;
  flags: Record<string, boolean>;
  revealed: Record<string, boolean>;
  startedAt: number;
  questionStarts: Record<string, number>;
  questionTimes: Record<string, number>;
};

export function TestEngine({
  test,
  learningMode = true,
}: {
  test: Test;
  learningMode?: boolean;
}) {
  const router = useRouter();

  // Pre-shuffle ordering items and matching pairs once per attempt for variety.
  const shuffledExtras = useMemo(() => {
    const map: Record<
      string,
      { items?: string[]; matchRight?: string[] }
    > = {};
    for (const q of test.questions) {
      if (q.type === "order") {
        map[q.id] = { items: shuffle(q.items) };
      }
      if (q.type === "match") {
        map[q.id] = { matchRight: shuffle(q.right) };
      }
    }
    return map;
  }, [test]);

  const [state, setState] = useState<State>(() => ({
    current: 0,
    answers: {},
    flags: {},
    revealed: {},
    startedAt: Date.now(),
    questionStarts: { [test.questions[0].id]: Date.now() },
    questionTimes: {},
  }));
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const [now, setNow] = useState(Date.now());

  const tickRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    tickRef.current = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, []);

  const totalMs = test.durationMinutes * 60 * 1000;
  const elapsedMs = now - state.startedAt;
  const remainingMs = Math.max(0, totalMs - elapsedMs);

  const current = test.questions[state.current];

  // Auto-submit on timer expiry.
  useEffect(() => {
    if (!submitted && remainingMs <= 0) {
      submit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingMs, submitted]);

  function recordTime(qid: string) {
    const start = state.questionStarts[qid] ?? Date.now();
    const delta = Date.now() - start;
    setState((s) => ({
      ...s,
      questionTimes: {
        ...s.questionTimes,
        [qid]: (s.questionTimes[qid] ?? 0) + delta,
      },
    }));
  }

  function goTo(idx: number) {
    if (submitted) return;
    if (idx < 0 || idx >= test.questions.length) return;
    recordTime(current.id);
    const next = test.questions[idx];
    setState((s) => ({
      ...s,
      current: idx,
      questionStarts: { ...s.questionStarts, [next.id]: Date.now() },
    }));
  }

  function setAnswer(qid: string, answer: Answer) {
    setState((s) => ({ ...s, answers: { ...s.answers, [qid]: answer } }));
  }

  function toggleFlag(qid: string) {
    setState((s) => ({ ...s, flags: { ...s.flags, [qid]: !s.flags[qid] } }));
  }

  function revealAnswer(qid: string) {
    setState((s) => ({ ...s, revealed: { ...s.revealed, [qid]: true } }));
  }

  function submit(autoTimeout = false) {
    if (submitting || submitted) return;
    setSubmitting(true);
    recordTime(current.id);
    setTimeout(() => {
      const finishedAt = Date.now();
      const durationMs = finishedAt - state.startedAt;

      let correctCount = 0;
      const byDomain: Record<string, { total: number; correct: number }> = {};
      const details: Attempt["details"] = [];

      for (const q of test.questions) {
        const ans = state.answers[q.id] ?? null;
        const isCorrect = checkCorrect(q, ans, shuffledExtras);
        if (isCorrect) correctCount++;
        if (!byDomain[q.domainId])
          byDomain[q.domainId] = { total: 0, correct: 0 };
        byDomain[q.domainId].total++;
        if (isCorrect) byDomain[q.domainId].correct++;
        details.push({
          qid: q.id,
          chosen: ans as number | number[] | string | string[] | boolean | null,
          isCorrect,
          flagged: !!state.flags[q.id],
          timeMs: state.questionTimes[q.id] ?? 0,
        });
      }

      const scorePct = correctCount / test.questions.length;
      const attempt: Attempt = {
        id: `${test.id}-${finishedAt}`,
        testId: test.id,
        startedAt: state.startedAt,
        finishedAt,
        durationMs,
        totalQuestions: test.questions.length,
        correct: correctCount,
        scorePct,
        byDomain,
        details,
      };
      recordAttempt(attempt);
      setSubmitted(true);
      setSubmitting(false);

      if (scorePct >= 0.8) {
        setConfetti(Date.now());
        toast.success(pickRandom(milestoneMessages.passedTest));
      } else if (autoTimeout) {
        toast.info("Timpul a expirat — vezi rezultatele și hai să mai încercăm.");
      } else {
        toast(pickRandom(milestoneMessages.failedTest), {
          icon: "💗",
        });
      }

      // Stash attempt id and navigate to results.
      try {
        sessionStorage.setItem("carmelica:lastAttempt", attempt.id);
      } catch {}
      router.replace(`/teste/${test.id}/rezultat?id=${attempt.id}`);
    }, 50);
  }

  // -------- UI --------

  if (submitted) return null;

  const answeredCount = Object.keys(state.answers).filter(
    (k) => state.answers[k] !== null && state.answers[k] !== undefined
  ).length;
  const flaggedCount = Object.values(state.flags).filter(Boolean).length;
  const lowTime = remainingMs < 5 * 60 * 1000;

  return (
    <div className="space-y-4">
      <LoveConfetti trigger={confetti} />
      <Card className="!p-4 sm:!p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex items-center gap-2 rounded-2xl px-3 py-1.5 font-mono text-lg font-bold tabular-nums",
                lowTime
                  ? "bg-rose-100 text-rose-700"
                  : "bg-blush-100 text-blush-800"
              )}
            >
              <Clock className="h-5 w-5" />
              {formatDuration(remainingMs)}
            </div>
            <span className="text-sm font-semibold text-rose-ink-soft">
              {ui.timeLeft}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-rose-ink">
            <span>
              {answeredCount} / {test.questions.length} {ui.answered.toLowerCase()}
            </span>
            {flaggedCount > 0 && (
              <span className="text-blush-700">{flaggedCount} {ui.flagged.toLowerCase()}</span>
            )}
            <Button
              variant="primary"
              size="sm"
              onClick={() => setConfirmOpen(true)}
            >
              <Send className="h-4 w-4" />
              {ui.submit}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
        <Card className="!p-6 sm:!p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="default">
                {ui.question} {state.current + 1} {ui.of} {test.questions.length}
              </Badge>
              <Badge variant="muted">{questionTypeLabel(current.type)}</Badge>
              <Badge variant="muted">
                Domain {current.subobjectiveId}
              </Badge>
            </div>
            <button
              onClick={() => toggleFlag(current.id)}
              className={cn(
                "flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
                state.flags[current.id]
                  ? "bg-amber-100 text-amber-800"
                  : "bg-blush-100 text-blush-800 hover:bg-blush-200"
              )}
            >
              {state.flags[current.id] ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
              {state.flags[current.id] ? ui.flagged : ui.flagForReview}
            </button>
          </div>

          <h2 className="text-lg font-semibold text-rose-ink sm:text-xl">
            {current.question}
          </h2>

          <div className="mt-5">
            {learningMode && state.revealed[current.id] ? (
              <FeedbackInline
                question={current}
                chosen={state.answers[current.id]}
                shuffledExtras={shuffledExtras[current.id]}
              />
            ) : (
              <QuestionInput
                question={current}
                answer={state.answers[current.id]}
                onAnswer={(a) => setAnswer(current.id, a)}
                shuffledExtras={shuffledExtras[current.id]}
              />
            )}
          </div>

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button
              variant="outline"
              onClick={() => goTo(state.current - 1)}
              disabled={state.current === 0}
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{ui.previous}</span>
            </Button>
            {(() => {
              const isLast = state.current === test.questions.length - 1;
              const hasAns = hasAnswer(state.answers[current.id]);
              const isRevealed = !!state.revealed[current.id];

              if (learningMode && hasAns && !isRevealed) {
                return (
                  <Button
                    variant="primary"
                    onClick={() => revealAnswer(current.id)}
                  >
                    <Eye className="h-4 w-4" />
                    Verifică răspunsul
                  </Button>
                );
              }
              if (isLast) {
                return (
                  <Button
                    variant="primary"
                    onClick={() => setConfirmOpen(true)}
                    disabled={submitting}
                  >
                    <Send className="h-4 w-4" />
                    {ui.submit}
                  </Button>
                );
              }
              return (
                <Button
                  variant="primary"
                  onClick={() => goTo(state.current + 1)}
                >
                  <span className="hidden sm:inline">{ui.next}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              );
            })()}
          </div>
        </Card>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <Card className="!p-4">
            <h3 className="mb-3 text-sm font-bold text-blush-800">{ui.goTo}</h3>
            <div className="grid grid-cols-8 gap-1.5 lg:grid-cols-5">
              {test.questions.map((q, i) => {
                const answered =
                  state.answers[q.id] !== undefined &&
                  state.answers[q.id] !== null;
                const flagged = !!state.flags[q.id];
                const active = i === state.current;
                return (
                  <button
                    key={q.id}
                    onClick={() => goTo(i)}
                    title={`${ui.question} ${i + 1}`}
                    className={cn(
                      "relative flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition-all",
                      active
                        ? "bg-blush-600 text-white shadow-md"
                        : answered
                        ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                        : "bg-blush-100 text-blush-800 hover:bg-blush-200"
                    )}
                  >
                    {i + 1}
                    {flagged && (
                      <Flag
                        className="absolute -right-1 -top-1 h-3 w-3 fill-amber-400 text-amber-700"
                        strokeWidth={2.5}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 space-y-1 text-xs text-rose-ink-soft">
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded bg-emerald-300" />
                {ui.answered}
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded bg-blush-200" />
                {ui.unanswered}
              </div>
              <div className="flex items-center gap-2">
                <Flag className="h-3 w-3 fill-amber-400 text-amber-700" />
                {ui.reviewMarked}
              </div>
            </div>
          </Card>
        </aside>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <CheckCircle2 className="mr-2 inline h-5 w-5 text-blush-600" />
              {ui.submit}?
            </DialogTitle>
            <DialogDescription>{ui.submitConfirm}</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-rose-ink-soft">
            {ui.answered}: <strong>{answeredCount}</strong> /{" "}
            {test.questions.length}
            {answeredCount < test.questions.length && (
              <span className="text-amber-700">
                {" "}
                · {test.questions.length - answeredCount} {ui.unanswered.toLowerCase()}
              </span>
            )}
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={() => setConfirmOpen(false)}
              disabled={submitting}
            >
              {ui.no}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setConfirmOpen(false);
                submit();
              }}
              disabled={submitting}
            >
              <Send className="h-4 w-4" />
              {ui.yes}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function hasAnswer(a: Answer | undefined): boolean {
  if (a === null || a === undefined) return false;
  if (typeof a === "string") return a.length > 0;
  if (Array.isArray(a)) {
    if (a.length === 0) return false;
    // For matching, every slot must be filled (non-empty string).
    if (typeof a[0] === "string") {
      return (a as string[]).every((x) => x && x.length > 0);
    }
    return true;
  }
  return true; // number or boolean
}

function questionTypeLabel(t: Question["type"]) {
  switch (t) {
    case "single":
      return "Single answer";
    case "multi":
      return "Select all that apply";
    case "tf":
      return "True / False";
    case "order":
      return "Place in order";
    case "match":
      return "Match pairs";
  }
}

// ----- Per-type input -----

type InputProps = {
  question: Question;
  answer: Answer | undefined;
  onAnswer: (a: Answer) => void;
  shuffledExtras?: { items?: string[]; matchRight?: string[] };
};

function QuestionInput({ question, answer, onAnswer, shuffledExtras }: InputProps) {
  switch (question.type) {
    case "single":
      return (
        <SingleInput
          question={question}
          answer={answer as number | undefined}
          onAnswer={(n) => onAnswer(n)}
        />
      );
    case "multi":
      return (
        <MultiInput
          question={question}
          answer={answer as number[] | undefined}
          onAnswer={(arr) => onAnswer(arr)}
        />
      );
    case "tf":
      return (
        <TFInput
          answer={answer as boolean | undefined}
          onAnswer={(b) => onAnswer(b)}
        />
      );
    case "order":
      return (
        <OrderInput
          shuffled={shuffledExtras?.items ?? question.items}
          answer={answer as string[] | undefined}
          onAnswer={(arr) => onAnswer(arr)}
        />
      );
    case "match":
      return (
        <MatchInput
          left={question.left}
          rightShuffled={shuffledExtras?.matchRight ?? question.right}
          answer={answer as string[] | undefined}
          onAnswer={(arr) => onAnswer(arr)}
        />
      );
  }
}

function SingleInput({
  question,
  answer,
  onAnswer,
}: {
  question: Extract<Question, { type: "single" }>;
  answer: number | undefined;
  onAnswer: (a: number) => void;
}) {
  return (
    <RadioGroup
      value={answer != null ? String(answer) : ""}
      onValueChange={(v) => onAnswer(Number(v))}
    >
      {question.options.map((opt, i) => (
        <label
          key={i}
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors",
            answer === i
              ? "border-blush-500 bg-blush-50"
              : "border-blush-200 bg-white/70 hover:bg-blush-50"
          )}
        >
          <RadioGroupItem value={String(i)} className="mt-0.5" />
          <span className="text-rose-ink">{opt}</span>
        </label>
      ))}
    </RadioGroup>
  );
}

function MultiInput({
  question,
  answer,
  onAnswer,
}: {
  question: Extract<Question, { type: "multi" }>;
  answer: number[] | undefined;
  onAnswer: (a: number[]) => void;
}) {
  const set = new Set(answer ?? []);
  function toggle(i: number) {
    if (set.has(i)) set.delete(i);
    else set.add(i);
    onAnswer(Array.from(set).sort((a, b) => a - b));
  }
  return (
    <div className="space-y-2">
      {question.pickN && (
        <p className="text-sm font-semibold text-blush-700">
          Select {question.pickN}.
        </p>
      )}
      {question.options.map((opt, i) => {
        const checked = set.has(i);
        return (
          <label
            key={i}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-colors",
              checked
                ? "border-blush-500 bg-blush-50"
                : "border-blush-200 bg-white/70 hover:bg-blush-50"
            )}
          >
            <Checkbox
              checked={checked}
              onCheckedChange={() => toggle(i)}
              className="mt-0.5"
            />
            <span className="text-rose-ink">{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

function TFInput({
  answer,
  onAnswer,
}: {
  answer: boolean | undefined;
  onAnswer: (a: boolean) => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      {[
        { v: true, label: "True / Adevărat" },
        { v: false, label: "False / Fals" },
      ].map((opt) => {
        const active = answer === opt.v;
        return (
          <button
            key={String(opt.v)}
            onClick={() => onAnswer(opt.v)}
            className={cn(
              "flex flex-1 items-center gap-3 rounded-2xl border-2 p-4 text-left transition-colors",
              active
                ? "border-blush-500 bg-blush-50"
                : "border-blush-200 bg-white/70 hover:bg-blush-50"
            )}
          >
            <span className="font-semibold text-rose-ink">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function OrderInput({
  shuffled,
  answer,
  onAnswer,
}: {
  shuffled: string[];
  answer: string[] | undefined;
  onAnswer: (a: string[]) => void;
}) {
  const order = answer ?? [];
  const remaining = shuffled.filter((s) => !order.includes(s));

  function pick(item: string) {
    onAnswer([...order, item]);
  }
  function unpick(item: string) {
    onAnswer(order.filter((x) => x !== item));
  }
  function moveUp(i: number) {
    if (i === 0) return;
    const next = [...order];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    onAnswer(next);
  }
  function moveDown(i: number) {
    if (i === order.length - 1) return;
    const next = [...order];
    [next[i + 1], next[i]] = [next[i], next[i + 1]];
    onAnswer(next);
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <h4 className="mb-2 text-sm font-semibold text-rose-ink-soft">
          Available
        </h4>
        <div className="space-y-2">
          {remaining.map((item) => (
            <button
              key={item}
              onClick={() => pick(item)}
              className="w-full rounded-xl border-2 border-blush-200 bg-white/80 p-3 text-left text-rose-ink hover:bg-blush-50"
            >
              {item}
            </button>
          ))}
          {remaining.length === 0 && (
            <p className="rounded-xl bg-blush-50 p-3 text-sm text-rose-ink-soft">
              All placed.
            </p>
          )}
        </div>
      </div>
      <div>
        <h4 className="mb-2 text-sm font-semibold text-rose-ink-soft">
          Your order (1 → last)
        </h4>
        <div className="space-y-2">
          {order.map((item, i) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-xl border-2 border-blush-300 bg-blush-50 p-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blush-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="flex-1 text-sm text-rose-ink">{item}</span>
              <button
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="rounded-md p-1 text-rose-ink-soft hover:bg-blush-100 disabled:opacity-30"
                aria-label="Move up"
              >
                ↑
              </button>
              <button
                onClick={() => moveDown(i)}
                disabled={i === order.length - 1}
                className="rounded-md p-1 text-rose-ink-soft hover:bg-blush-100 disabled:opacity-30"
                aria-label="Move down"
              >
                ↓
              </button>
              <button
                onClick={() => unpick(item)}
                className="rounded-md p-1 text-rose-700 hover:bg-rose-100"
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
          ))}
          {order.length === 0 && (
            <p className="rounded-xl bg-blush-50 p-3 text-sm text-rose-ink-soft">
              Click items on the left to place them in order.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function MatchInput({
  left,
  rightShuffled,
  answer,
  onAnswer,
}: {
  left: string[];
  rightShuffled: string[];
  answer: string[] | undefined;
  onAnswer: (a: string[]) => void;
}) {
  const cur = answer ?? Array(left.length).fill("");
  function setAt(i: number, value: string) {
    const next = [...cur];
    // ensure uniqueness — if value is already used, swap
    const existingIdx = next.indexOf(value);
    if (existingIdx >= 0 && existingIdx !== i) {
      next[existingIdx] = next[i] || "";
    }
    next[i] = value;
    onAnswer(next);
  }
  return (
    <div className="space-y-3">
      {left.map((label, i) => (
        <div
          key={i}
          className="flex flex-col gap-2 rounded-2xl border-2 border-blush-200 bg-white/70 p-3 sm:flex-row sm:items-center"
        >
          <div className="flex-1 font-semibold text-rose-ink">{label}</div>
          <div className="text-rose-ink-soft sm:px-2">→</div>
          <select
            value={cur[i] ?? ""}
            onChange={(e) => setAt(i, e.target.value)}
            className="flex-1 rounded-xl border-2 border-blush-200 bg-white p-2.5 text-rose-ink focus:border-blush-500 focus:outline-none"
          >
            <option value="">— pick a match —</option>
            {rightShuffled.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}

// ----- Inline feedback (learning mode, per-question reveal) -----

function FeedbackInline({
  question,
  chosen,
  shuffledExtras,
}: {
  question: Question;
  chosen: Answer | undefined;
  shuffledExtras?: { items?: string[]; matchRight?: string[] };
}) {
  const isCorrect = checkCorrect(
    question,
    chosen ?? null,
    shuffledExtras ? { [question.id]: shuffledExtras } : {}
  );
  return (
    <div className="space-y-3">
      <FeedbackBody question={question} chosen={chosen} />
      <div
        className={cn(
          "flex items-start gap-3 rounded-2xl border-2 p-4",
          isCorrect
            ? "border-emerald-400 bg-emerald-50 text-emerald-900"
            : "border-rose-400 bg-rose-50 text-rose-900"
        )}
      >
        {isCorrect ? (
          <Sparkles className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
        ) : (
          <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600" />
        )}
        <div>
          <div className="font-bold">
            {isCorrect ? "Corect!" : "Greșit"}
          </div>
          <p className="mt-1 text-sm leading-relaxed">{question.explanation}</p>
        </div>
      </div>
    </div>
  );
}

function FeedbackBody({
  question,
  chosen,
}: {
  question: Question;
  chosen: Answer | undefined;
}) {
  switch (question.type) {
    case "single": {
      const userIdx = typeof chosen === "number" ? chosen : -1;
      return (
        <ul className="space-y-2">
          {question.options.map((opt, i) => {
            const isCorrectOpt = i === question.correct;
            const isUser = userIdx === i;
            return (
              <li
                key={i}
                className={cn(
                  "flex items-start gap-2 rounded-2xl border-2 p-3 text-rose-ink",
                  isCorrectOpt
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : isUser
                    ? "border-rose-400 bg-rose-50 text-rose-900"
                    : "border-blush-200 bg-white/60"
                )}
              >
                {isCorrectOpt ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                ) : isUser ? (
                  <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-rose-600" />
                ) : (
                  <span className="mt-1 inline-block h-3 w-3 flex-shrink-0 rounded-full border-2 border-blush-300" />
                )}
                <span>{opt}</span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "multi": {
      const userArr = Array.isArray(chosen) ? (chosen as number[]) : [];
      return (
        <ul className="space-y-2">
          {question.options.map((opt, i) => {
            const isCorrectOpt = question.correct.includes(i);
            const isUser = userArr.includes(i);
            const wrongPick = isUser && !isCorrectOpt;
            const missedPick = !isUser && isCorrectOpt;
            return (
              <li
                key={i}
                className={cn(
                  "flex items-start gap-2 rounded-2xl border-2 p-3",
                  isCorrectOpt
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : wrongPick
                    ? "border-rose-400 bg-rose-50 text-rose-900"
                    : "border-blush-200 bg-white/60 text-rose-ink"
                )}
              >
                {isCorrectOpt ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" />
                ) : wrongPick ? (
                  <XCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-rose-600" />
                ) : (
                  <span className="mt-1 inline-block h-3 w-3 flex-shrink-0 rounded-full border-2 border-blush-300" />
                )}
                <span>
                  {opt}
                  {missedPick && (
                    <span className="ml-2 text-xs font-semibold uppercase">
                      (de bifat)
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    case "tf": {
      const userVal = chosen as boolean | undefined;
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {[true, false].map((v) => {
            const isCorrectOpt = v === question.correct;
            const isUser = userVal === v;
            return (
              <div
                key={String(v)}
                className={cn(
                  "flex items-center gap-2 rounded-2xl border-2 p-3 font-semibold",
                  isCorrectOpt
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : isUser
                    ? "border-rose-400 bg-rose-50 text-rose-900"
                    : "border-blush-200 bg-white/60 text-rose-ink"
                )}
              >
                {isCorrectOpt ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : isUser ? (
                  <XCircle className="h-4 w-4 text-rose-600" />
                ) : null}
                {v ? "True / Adevărat" : "False / Fals"}
              </div>
            );
          })}
        </div>
      );
    }
    case "order": {
      const userArr = Array.isArray(chosen) ? (chosen as string[]) : [];
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-rose-ink-soft">
              Ordinea ta
            </h4>
            <ol className="space-y-1">
              {userArr.length === 0 ? (
                <li className="rounded-xl bg-blush-50 p-2 text-sm italic text-rose-ink-soft">
                  Niciun răspuns
                </li>
              ) : (
                userArr.map((it, i) => {
                  const ok = it === question.items[i];
                  return (
                    <li
                      key={i}
                      className={cn(
                        "rounded-xl border-2 p-2 text-sm",
                        ok
                          ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                          : "border-rose-300 bg-rose-50 text-rose-900"
                      )}
                    >
                      {i + 1}. {it}
                    </li>
                  );
                })
              )}
            </ol>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-700">
              Ordinea corectă
            </h4>
            <ol className="space-y-1">
              {question.items.map((it, i) => (
                <li
                  key={i}
                  className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-2 text-sm font-semibold text-emerald-900"
                >
                  {i + 1}. {it}
                </li>
              ))}
            </ol>
          </div>
        </div>
      );
    }
    case "match": {
      const userArr = Array.isArray(chosen) ? (chosen as string[]) : [];
      return (
        <ul className="space-y-2">
          {question.left.map((label, i) => {
            const userMatch = userArr[i] || "—";
            const correctMatch = question.right[i];
            const ok = userMatch === correctMatch;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-2xl border-2 p-3 text-sm",
                  ok
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : "border-rose-400 bg-rose-50 text-rose-900"
                )}
              >
                <div className="font-semibold">{label}</div>
                <div className="mt-1">
                  {ok ? (
                    <>→ <strong>{correctMatch}</strong></>
                  ) : (
                    <>
                      → <span className="line-through opacity-70">{userMatch}</span>
                      {" "}(corect: <strong>{correctMatch}</strong>)
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      );
    }
  }
}

// ----- Correctness checker -----

function checkCorrect(
  q: Question,
  ans: Answer,
  shuffled: Record<string, { items?: string[]; matchRight?: string[] }>
) {
  if (ans === null || ans === undefined || ans === "") return false;
  switch (q.type) {
    case "single":
      return typeof ans === "number" && ans === q.correct;
    case "multi": {
      if (!Array.isArray(ans)) return false;
      const a = (ans as number[]).slice().sort();
      const c = q.correct.slice().sort();
      return a.length === c.length && a.every((v, i) => v === c[i]);
    }
    case "tf":
      return typeof ans === "boolean" && ans === q.correct;
    case "order": {
      if (!Array.isArray(ans)) return false;
      const a = ans as string[];
      return (
        a.length === q.items.length && a.every((v, i) => v === q.items[i])
      );
    }
    case "match": {
      if (!Array.isArray(ans)) return false;
      const a = ans as string[];
      // q.right is the correct match for q.left[i]
      return (
        a.length === q.left.length &&
        a.every((v, i) => v === q.right[i])
      );
    }
  }
}
