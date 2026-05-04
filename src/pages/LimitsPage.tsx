import { useState, type ReactNode } from "react";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Input } from "@/components/shared/Input";
import { Badge } from "@/components/shared/Badge";
import { Modal } from "@/components/shared/Modal";
import {
  useLimitsStore,
  useSelfExclusionStatus,
  type SelfExclusionPeriod,
} from "@/store/useLimitsStore";
import { useI18n } from "@/i18n";

export function LimitsPage() {
  const { strings } = useI18n();

  return (
    <div className="flex flex-col gap-5 max-w-[800px] mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold text-textPrimary">
          {strings.limitsPage.title}
        </h1>
        <p className="text-sm text-textSecondary mt-1">
          {strings.limitsPage.subtitle}
        </p>
      </div>

      <SelfExclusionSection />
      <LimitsSection />
      <RegulatorNote />
    </div>
  );
}

function LimitsSection() {
  const depositLimit = useLimitsStore((s) => s.depositLimitDaily);
  const lossLimit = useLimitsStore((s) => s.lossLimitDaily);
  const sessionMinutes = useLimitsStore((s) => s.sessionMinutes);
  const setDepositLimit = useLimitsStore((s) => s.setDepositLimit);
  const setLossLimit = useLimitsStore((s) => s.setLossLimit);
  const setSessionLimit = useLimitsStore((s) => s.setSessionLimit);
  const { strings, formatNumber } = useI18n();

  return (
    <Card>
      <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-4">
        {strings.limitsPage.sectionLimits}
      </p>
      <div className="flex flex-col gap-5">
        <LimitRow
          label={strings.limitsPage.depositLimitLabel}
          hint={strings.limitsPage.depositLimitHint}
          value={depositLimit}
          onSave={setDepositLimit}
          unit={strings.wallet.currencyShort}
          formatNumber={formatNumber}
          strings={strings}
        />
        <LimitRow
          label={strings.limitsPage.lossLimitLabel}
          hint={strings.limitsPage.lossLimitHint}
          value={lossLimit}
          onSave={setLossLimit}
          unit={strings.wallet.currencyShort}
          formatNumber={formatNumber}
          strings={strings}
        />
        <LimitRow
          label={strings.limitsPage.sessionLimitLabel}
          hint={strings.limitsPage.sessionLimitHint}
          value={sessionMinutes}
          onSave={setSessionLimit}
          unit={strings.limitsPage.unitMinutes}
          formatNumber={formatNumber}
          strings={strings}
        />
      </div>
    </Card>
  );
}

function LimitRow({
  label,
  hint,
  value,
  onSave,
  unit,
  formatNumber,
  strings,
}: {
  label: string;
  hint: string;
  value: number | null;
  onSave: (n: number | null) => void;
  unit: string;
  formatNumber: (n: number) => string;
  strings: ReturnType<typeof useI18n>["strings"];
}) {
  const [draft, setDraft] = useState<string>(value !== null ? String(value) : "");
  const [savedFlash, setSavedFlash] = useState(false);

  function commit() {
    const num = draft === "" ? null : Number(draft);
    onSave(num);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
  }

  function clear() {
    setDraft("");
    onSave(null);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1500);
  }

  const dirty =
    (draft === "" ? null : Number(draft) || 0) !== (value ?? null);

  return (
    <div className="border-t border-muted/30 first:border-t-0 first:pt-0 pt-5">
      <div className="flex items-baseline justify-between mb-1">
        <p className="text-sm font-semibold text-textPrimary">{label}</p>
        {value !== null ? (
          <Badge tone="primary">
            {formatNumber(value)} {unit}
          </Badge>
        ) : (
          <span className="text-[11px] text-textSecondary">
            {strings.limitsPage.noLimit}
          </span>
        )}
      </div>
      <p className="text-xs text-textSecondary mb-3">{hint}</p>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 min-w-[180px]">
          <Input
            type="number"
            inputMode="numeric"
            inputSize="md"
            min={0}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="0"
            trailing={unit}
          />
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={commit}
          disabled={!dirty}
        >
          {savedFlash ? strings.limitsPage.savedHint : strings.limitsPage.saveCta}
        </Button>
        {value !== null && (
          <Button variant="secondary" size="md" onClick={clear}>
            {strings.limitsPage.clearLimit}
          </Button>
        )}
      </div>
    </div>
  );
}

function SelfExclusionSection() {
  const status = useSelfExclusionStatus();
  const selfExclude = useLimitsStore((s) => s.selfExclude);
  const clearSelfExclusion = useLimitsStore((s) => s.clearSelfExclusion);
  const [pendingPeriod, setPendingPeriod] = useState<SelfExclusionPeriod | null>(
    null,
  );
  const { strings, locale } = useI18n();

  const periods: { id: SelfExclusionPeriod; label: string }[] = [
    { id: "24h", label: strings.limitsPage.exclude24h },
    { id: "7d", label: strings.limitsPage.exclude7d },
    { id: "30d", label: strings.limitsPage.exclude30d },
    { id: "indefinite", label: strings.limitsPage.excludeIndef },
  ];

  function handleConfirm() {
    if (pendingPeriod) {
      selfExclude(pendingPeriod);
      setPendingPeriod(null);
    }
  }

  return (
    <Card>
      <p className="text-[11px] uppercase tracking-wider text-textSecondary mb-2">
        {strings.limitsPage.sectionExclusion}
      </p>
      <p className="text-xs text-textSecondary mb-4 leading-relaxed">
        {strings.limitsPage.exclusionDesc}
      </p>

      {status.active ? (
        <div className="rounded-2xl bg-danger/10 border border-danger/40 px-4 py-3">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-sm font-semibold text-danger-400">
                {strings.limitsPage.activeNotice}
              </p>
              <p className="text-[11px] text-textSecondary mt-0.5">
                {status.expiresAt
                  ? `${strings.limitsPage.activeUntil} ${formatExpiry(status.expiresAt, locale)}`
                  : strings.limitsPage.activeIndef}
              </p>
            </div>
            <Badge tone="danger" dot>
              {status.period?.toUpperCase() ?? ""}
            </Badge>
          </div>
          {status.expiresAt && new Date(status.expiresAt) > new Date() ? (
            <p className="text-[11px] text-textSecondary">
              {strings.limitsPage.cannotRemoveYet}
            </p>
          ) : (
            <Button
              variant="danger"
              size="md"
              onClick={clearSelfExclusion}
              className="mt-1"
            >
              {strings.limitsPage.removeExclusion}
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {periods.map((p) => (
            <Button
              key={p.id}
              variant="secondary"
              size="md"
              onClick={() => setPendingPeriod(p.id)}
            >
              {p.label}
            </Button>
          ))}
        </div>
      )}

      <Modal
        open={pendingPeriod !== null}
        onClose={() => setPendingPeriod(null)}
        title={strings.limitsPage.confirmExcludeTitle}
      >
        <p className="text-sm text-textSecondary leading-relaxed mb-2">
          {strings.limitsPage.confirmExcludeBody}
        </p>
        {pendingPeriod && (
          <p className="text-base font-semibold text-textPrimary mb-4">
            {periodLabel(pendingPeriod, strings)}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => setPendingPeriod(null)}>
            {strings.limitsPage.confirmExcludeCancel}
          </Button>
          <Button variant="danger" onClick={handleConfirm}>
            {strings.limitsPage.confirmExcludeCta}
          </Button>
        </div>
      </Modal>
    </Card>
  );
}

function RegulatorNote() {
  const { strings } = useI18n();
  return (
    <p className="text-[11px] text-textSecondary leading-relaxed text-center px-2">
      {strings.limitsPage.regulatorNote}
    </p>
  );
}

function formatExpiry(iso: string, locale: string): string {
  return new Date(iso).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function periodLabel(
  period: SelfExclusionPeriod,
  strings: ReturnType<typeof useI18n>["strings"],
): string {
  switch (period) {
    case "24h":
      return strings.limitsPage.exclude24h;
    case "7d":
      return strings.limitsPage.exclude7d;
    case "30d":
      return strings.limitsPage.exclude30d;
    case "indefinite":
      return strings.limitsPage.excludeIndef;
  }
}
