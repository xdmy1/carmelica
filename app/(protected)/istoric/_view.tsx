"use client";

import Link from "next/link";
import { ArrowRight, History as HistoryIcon, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProgress } from "@/components/use-progress";
import { TESTS, getTest } from "@/data/tests";
import { resetProgress } from "@/lib/storage";
import { formatDate, formatDuration } from "@/lib/utils";
import { ui } from "@/lib/messages-ro";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export function HistoryView() {
  const progress = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const sorted = [...progress.attempts].sort(
    (a, b) => b.finishedAt - a.finishedAt
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-blush-800 sm:text-4xl">
            <HistoryIcon className="mr-2 inline h-7 w-7 text-blush-600" />
            {ui.historyTitle}
          </h1>
          <p className="text-rose-ink-soft">{ui.historySubtitle}</p>
        </div>
        {sorted.length > 0 && (
          <Button variant="outline" size="sm" onClick={() => setConfirmReset(true)}>
            <Trash2 className="h-4 w-4" />
            Șterge tot
          </Button>
        )}
      </header>

      {sorted.length === 0 ? (
        <Card>
          <CardContent className="text-center">
            <p className="text-rose-ink">{ui.noAttemptsYet}</p>
            <Button asChild variant="primary" className="mt-4">
              <Link href="/teste">
                {ui.startTest}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {sorted.map((a, i) => {
            const test = getTest(a.testId);
            const passed = a.scorePct >= 0.8;
            const closeReady = a.scorePct >= 0.7 && !passed;
            return (
              <Card key={a.id} className="!p-4 sm:!p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="default">
                        #{sorted.length - i}
                      </Badge>
                      <span className="font-bold text-rose-ink">
                        {test?.title ?? a.testId}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-rose-ink-soft">
                      {ui.date}: {formatDate(new Date(a.finishedAt).toISOString())} ·{" "}
                      {ui.timeSpent}: {formatDuration(a.durationMs)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        passed ? "success" : closeReady ? "warning" : "danger"
                      }
                    >
                      {Math.round(a.scorePct * 100)}%
                    </Badge>
                    <span className="text-sm text-rose-ink-soft">
                      {a.correct} / {a.totalQuestions}
                    </span>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/teste/${a.testId}/rezultat?id=${a.id}`}>
                        Detalii
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Sumar pe teste</CardTitle>
          <CardDescription>
            Cel mai bun scor pe fiecare test
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {TESTS.map((t) => {
              const tests = sorted.filter((a) => a.testId === t.id);
              const best = tests.length
                ? Math.max(...tests.map((a) => a.scorePct))
                : null;
              const passed = best !== null && best >= 0.8;
              return (
                <div
                  key={t.id}
                  className="rounded-2xl bg-blush-50 p-3 text-sm"
                >
                  <div className="font-bold text-blush-800">{t.title}</div>
                  <div className="mt-1 flex items-center justify-between text-xs text-rose-ink-soft">
                    <span>{tests.length} {ui.attempts}</span>
                    {best === null ? (
                      <Badge variant="muted">{ui.notAttempted}</Badge>
                    ) : (
                      <Badge variant={passed ? "success" : "warning"}>
                        Best {Math.round(best * 100)}%
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Dialog open={confirmReset} onOpenChange={setConfirmReset}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sigur ștergi tot istoricul?</DialogTitle>
            <DialogDescription>
              Această acțiune nu se mai poate anula. Toate testele și lecțiile
              finalizate vor dispărea.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              variant="outline"
              onClick={() => setConfirmReset(false)}
              disabled={resetting}
            >
              {ui.cancel}
            </Button>
            <Button
              variant="danger"
              disabled={resetting}
              onClick={async () => {
                setResetting(true);
                try {
                  await resetProgress();
                  toast("Am șters istoricul.");
                } catch {
                  toast.error("Nu am putut șterge complet — încearcă din nou.");
                } finally {
                  setResetting(false);
                  setConfirmReset(false);
                }
              }}
            >
              <Trash2 className="h-4 w-4" />
              {resetting ? "Se șterge..." : "Da, șterge tot"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
