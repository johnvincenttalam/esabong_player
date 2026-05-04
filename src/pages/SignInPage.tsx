import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { Logo } from "@/components/shared/Logo";
import { useAuthStore } from "@/store/useAuthStore";
import { useI18n } from "@/i18n";

interface LocationState {
  from?: string;
}

export function SignInPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const signIn = useAuthStore((s) => s.signIn);
  const navigate = useNavigate();
  const location = useLocation();
  const { strings } = useI18n();

  const from = (location.state as LocationState | null)?.from ?? "/";

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError(strings.auth.requireFields);
      return;
    }
    signIn({ name, email });
    navigate(from, { replace: true });
  }

  function demoLogin() {
    signIn({ name: "Demo User", email: "demo@pulseplay.mx" });
    navigate(from, { replace: true });
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Logo size="lg" />
        </div>

        <Card>
          <div className="mb-5">
            <h1 className="text-xl font-bold text-textPrimary">
              {strings.auth.signInTitle}
            </h1>
            <p className="text-sm text-textSecondary mt-1">
              {strings.auth.signInSubtitle}
            </p>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-3">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-textSecondary mb-1.5 block">
                {strings.auth.nameLabel}
              </label>
              <Input
                type="text"
                inputSize="md"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={strings.auth.namePlaceholder}
                autoComplete="name"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-wider text-textSecondary mb-1.5 block">
                {strings.auth.emailLabel}
              </label>
              <Input
                type="email"
                inputSize="md"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={strings.auth.emailPlaceholder}
                autoComplete="email"
              />
            </div>

            {error && (
              <p className="text-xs text-danger-400 mt-1">{error}</p>
            )}

            <Button type="submit" variant="primary" size="lg" className="mt-2">
              {strings.auth.signInCta}
            </Button>

            <div className="flex items-center gap-3 my-1">
              <span className="flex-1 h-px bg-muted/40" />
              <span className="text-[10px] uppercase tracking-wider text-textSecondary">
                {strings.app.realtimeDemo}
              </span>
              <span className="flex-1 h-px bg-muted/40" />
            </div>

            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={demoLogin}
            >
              {strings.auth.demoLogin}
            </Button>

            <p className="text-[11px] text-textSecondary text-center mt-1">
              {strings.auth.demoHint}
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}
