import { LoginForm } from "@/components/login-form";
import { LoveBanner } from "@/components/love-banner";

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1
            className="text-5xl text-blush-700 font-bold drop-shadow-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Carmelica
          </h1>
          <p className="mt-2 text-rose-ink-soft">
            platforma ta de pregătire ✨
          </p>
        </div>
        <div className="glass-card-strong rounded-3xl p-7">
          <LoginForm />
        </div>
        <div className="mt-6">
          <LoveBanner />
        </div>
        <p className="mt-6 text-center text-xs text-rose-ink-soft/70">
          Făcut cu drag de Dami pentru Carmelica 💗
        </p>
      </div>
    </main>
  );
}
