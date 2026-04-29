"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, ListChecks, Sparkles, GraduationCap, Timer } from "lucide-react";
import type { Test } from "@/data/tests/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TestEngine } from "@/components/test-engine";
import { cn } from "@/lib/utils";
import { ui } from "@/lib/messages-ro";

type Mode = "learn" | "exam";

export function TestRunner({ test }: { test: Test }) {
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<Mode>("learn");

  if (!started) {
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
          <div className="space-y-3">
            <Badge variant="default" className="text-sm">
              {ui.testNumber} {test.number}
            </Badge>
            <h1 className="text-3xl font-bold text-blush-800">{test.title}</h1>
            <p className="text-rose-ink-soft">{test.subtitle}</p>
          </div>

          <div className="my-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-blush-50 p-4 text-center">
              <ListChecks className="mx-auto h-6 w-6 text-blush-600" />
              <div className="mt-1 text-2xl font-bold text-blush-800">
                {test.questions.length}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-ink-soft">
                {ui.questions}
              </div>
            </div>
            <div className="rounded-2xl bg-blush-50 p-4 text-center">
              <Clock className="mx-auto h-6 w-6 text-blush-600" />
              <div className="mt-1 text-2xl font-bold text-blush-800">
                {test.durationMinutes}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-ink-soft">
                minute
              </div>
            </div>
            <div className="rounded-2xl bg-blush-50 p-4 text-center">
              <Sparkles className="mx-auto h-6 w-6 text-blush-600" />
              <div className="mt-1 text-2xl font-bold text-blush-800">80%</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-rose-ink-soft">
                target
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-blush-800">Alege modul</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <ModeOption
                icon={<GraduationCap className="h-6 w-6" />}
                title="Mod învățare"
                desc="Vezi imediat dacă răspunsul e corect (verde) sau greșit (roșu) + explicația, după fiecare întrebare."
                active={mode === "learn"}
                onClick={() => setMode("learn")}
              />
              <ModeOption
                icon={<Timer className="h-6 w-6" />}
                title="Mod examen"
                desc="Exact ca la examenul real Certiport: scor și explicații doar la final, fără feedback între întrebări."
                active={mode === "exam"}
                onClick={() => setMode("exam")}
              />
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-blush-50 p-4 text-sm text-rose-ink">
            <p className="font-semibold text-blush-800">Reguli</p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li>
                Cronometrul pornește când dai start și se oprește când trimiți
                testul.
              </li>
              <li>
                Poți marca întrebări cu un steguleț ca să revii la ele.
              </li>
              <li>
                După ce trimiți, vezi scorul și explicațiile pentru fiecare
                răspuns.
              </li>
              <li>
                Datele se salvează automat — poți continua testul de pe alt
                device dacă te-ai logat.
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button asChild variant="outline" size="lg">
              <Link href="/teste">{ui.cancel}</Link>
            </Button>
            <Button variant="primary" size="lg" onClick={() => setStarted(true)}>
              {ui.startTest}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return <TestEngine test={test} learningMode={mode === "learn"} />;
}

function ModeOption({
  icon,
  title,
  desc,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all",
        active
          ? "border-blush-500 bg-blush-50 shadow-soft"
          : "border-blush-200 bg-white/70 hover:border-blush-300"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full",
          active ? "bg-blush-500 text-white" : "bg-blush-100 text-blush-700"
        )}
      >
        {icon}
      </div>
      <div className="font-bold text-blush-800">{title}</div>
      <p className="text-xs text-rose-ink-soft">{desc}</p>
    </button>
  );
}
