import { Link } from "react-router-dom";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { Badge } from "@/components/shared/Badge";
import {
  useCurrentCashOutValue,
  useCurrentMultiplier,
  useGameStore,
} from "@/store/useGameStore";
import { useI18n } from "@/i18n";

export function OpenBetsPage() {
  const hasBetPlaced = useGameStore((s) => s.hasBetPlaced);
  const isCashedOut = useGameStore((s) => s.isCashedOut);
  const lastResult = useGameStore((s) => s.lastResult);
  const stakeLocked = useGameStore((s) => s.stakeLocked);
  const lockedMultiplier = useGameStore((s) => s.lockedMultiplier);
  const selectedColor = useGameStore((s) => s.selectedColor);
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const isLocked = useGameStore((s) => s.isLocked);
  const cashOutValue = useCurrentCashOutValue();
  const liveMultiplier = useCurrentMultiplier(selectedColor);
  const { strings, formatNumber } = useI18n();

  const isOpen = hasBetPlaced && !isCashedOut && !lastResult;
  const bout = fightCard.bouts[currentBoutIndex];
  const projectedPayout =
    lockedMultiplier !== null ? Math.round(stakeLocked * lockedMultiplier) : 0;

  return (
    <div className="flex flex-col gap-5 max-w-[700px] mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold text-textPrimary">
          {strings.openBetsPage.title}
        </h1>
        <p className="text-sm text-textSecondary mt-1">
          {strings.openBetsPage.subtitle}
        </p>
      </div>

      {!isOpen || !bout || !selectedColor ? (
        <Card>
          <div className="py-10 text-center">
            <p className="text-sm text-textSecondary mb-4">
              {strings.openBetsPage.empty}
            </p>
            <Link to="/">
              <Button variant="primary">
                {strings.openBetsPage.goLive}
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-textSecondary">
                {strings.openBetsPage.boutContext} {bout.number}
              </p>
              <p className="text-base font-semibold text-textPrimary mt-0.5">
                {bout.gallos.rojo.name} vs {bout.gallos.verde.name}
              </p>
            </div>
            <Badge tone={isLocked ? "locked" : "live"} dot={!isLocked}>
              {isLocked ? strings.status.locked : strings.openBetsPage.pendingTag}
            </Badge>
          </div>

          <div className="rounded-2xl bg-black/30 border border-muted/40 px-4 py-3 mb-4">
            <p className="text-[11px] uppercase tracking-wider text-textSecondary">
              {strings.openBetsPage.yourPick}
            </p>
            <p
              className={`text-2xl font-bold ${
                selectedColor === "rojo" ? "text-danger-400" : "text-primary-400"
              }`}
            >
              {selectedColor === "rojo"
                ? strings.gallo.rojo
                : strings.gallo.verde}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <DetailTile
              label={strings.result.stake}
              value={formatNumber(stakeLocked)}
            />
            <DetailTile
              label={strings.openBetsPage.lockedAt}
              value={
                lockedMultiplier !== null
                  ? `${lockedMultiplier.toFixed(2)}×`
                  : "—"
              }
              valueCls="text-accent"
            />
            <DetailTile
              label={strings.bet.projectedPayout}
              value={formatNumber(projectedPayout)}
              valueCls="text-textPrimary"
            />
            <DetailTile
              label={strings.openBetsPage.currentValue}
              value={
                cashOutValue !== null ? formatNumber(cashOutValue) : "—"
              }
              valueCls={
                cashOutValue !== null && cashOutValue >= stakeLocked
                  ? "text-primary-400"
                  : "text-danger-400"
              }
            />
          </div>

          {!isLocked && liveMultiplier !== null && lockedMultiplier !== null && (
            <div className="text-[11px] text-textSecondary text-center tabular-nums">
              <span>{liveMultiplier.toFixed(2)}× · </span>
              <span
                className={
                  liveMultiplier >= lockedMultiplier
                    ? "text-danger-400"
                    : "text-primary-400"
                }
              >
                {liveMultiplier >= lockedMultiplier
                  ? `↑ ${strings.openBetsPage.lineLonger}`
                  : `↓ ${strings.openBetsPage.lineShorter}`}
              </span>
            </div>
          )}

          <div className="mt-4">
            <Link to="/">
              <Button variant="secondary" className="w-full">
                {strings.openBetsPage.goLive}
              </Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}

function DetailTile({
  label,
  value,
  valueCls = "",
}: {
  label: string;
  value: string;
  valueCls?: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.02] border border-muted/30 px-3 py-3">
      <p className="text-[10px] uppercase tracking-wider text-textSecondary">
        {label}
      </p>
      <p className={`text-base font-semibold tabular-nums mt-0.5 ${valueCls}`}>
        {value}
      </p>
    </div>
  );
}
