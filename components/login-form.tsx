"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Heart, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ui } from "@/lib/messages-ro";

const NAMES = ["Carmelica"];

export function LoginForm() {
  const router = useRouter();
  const [name, setName] = useState<string>("Carmelica");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name) {
      toast.error("Alege un nume");
      return;
    }
    if (day.length < 1 || month.length < 1 || year.length < 4) {
      toast.error("Completează data");
      return;
    }
    const password = `${day.padStart(2, "0")}${month.padStart(2, "0")}${year}`;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error || ui.loginError);
        return;
      }
      toast.success("te besk Carmelica 💗");
      router.replace("/dashboard");
      router.refresh();
    } catch {
      toast.error("Eroare, mai încearcă");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">{ui.selectName}</Label>
        <Select value={name} onValueChange={setName}>
          <SelectTrigger id="name">
            <SelectValue placeholder="Carmelica" />
          </SelectTrigger>
          <SelectContent>
            {NAMES.map((n) => (
              <SelectItem key={n} value={n}>
                {n} 🌸
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label>{ui.password}</Label>
        <p className="text-xs text-rose-ink-soft/80">{ui.passwordHint}</p>
        <div className="flex gap-2">
          <Input
            inputMode="numeric"
            maxLength={2}
            placeholder="zz"
            value={day}
            onChange={(e) => setDay(e.target.value.replace(/\D/g, ""))}
            aria-label="Zi"
            className="text-center"
          />
          <Input
            inputMode="numeric"
            maxLength={2}
            placeholder="ll"
            value={month}
            onChange={(e) => setMonth(e.target.value.replace(/\D/g, ""))}
            aria-label="Luna"
            className="text-center"
          />
          <Input
            inputMode="numeric"
            maxLength={4}
            placeholder="aaaa"
            value={year}
            onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
            aria-label="An"
            className="text-center"
          />
        </div>
      </div>

      <Button type="submit" disabled={loading} size="lg">
        {loading ? (
          <span className="flex items-center gap-2">
            <Heart className="h-4 w-4 animate-pulse" />
            ...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <LogIn className="h-4 w-4" />
            {ui.loginButton}
          </span>
        )}
      </Button>
    </form>
  );
}
