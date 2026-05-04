import { Card } from "@/components/shared/Card";
import { Badge, type BadgeTone } from "@/components/shared/Badge";
import { useGameStore } from "@/store/useGameStore";
import { useI18n } from "@/i18n";
import type { Bout, BoutStatus, GalloColor } from "@/types";

const COLOR_DOT: Record<GalloColor, string> = {
  rojo: "bg-danger",
  verde: "bg-primary",
};

export function FightCard() {
  const fightCard = useGameStore((s) => s.fightCard);
  const currentBoutIndex = useGameStore((s) => s.currentBoutIndex);
  const { strings } = useI18n();

  return (
    <Card>
      <div className="flex items-baseline justify-between mb-3">
        <p className="text-[11px] uppercase tracking-wider text-textSecondary">
          {strings.card.title}
        </p>
        <p className="text-[11px] text-textSecondary">
          {fightCard.venue}, {fightCard.city}
        </p>
      </div>
      <ul className="space-y-1.5">
        {fightCard.bouts.map((bout, i) => (
          <BoutRow
            key={bout.id}
            bout={bout}
            isCurrent={i === currentBoutIndex}
            strings={strings}
          />
        ))}
      </ul>
    </Card>
  );
}

function BoutRow({
  bout,
  isCurrent,
  strings,
}: {
  bout: Bout;
  isCurrent: boolean;
  strings: ReturnType<typeof useI18n>["strings"];
}) {
  const statusBadge = renderStatus(bout.status, strings);

  return (
    <li
      className={[
        "flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm",
        "border transition-colors",
        isCurrent
          ? "border-accent/40 bg-accent/5"
          : "border-muted/30 bg-white/[0.02]",
      ].join(" ")}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={[
            "w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold tabular-nums",
            isCurrent ? "bg-accent text-slate-950" : "bg-white/5 text-textSecondary",
          ].join(" ")}
        >
          {bout.number}
        </span>
        <div className="min-w-0">
          <p className="text-textPrimary truncate">
            <GalloInline color="rojo" name={bout.gallos.rojo.name} />
            <span className="text-textSecondary mx-1.5">vs</span>
            <GalloInline color="verde" name={bout.gallos.verde.name} />
          </p>
          {bout.status === "settled" && bout.winner && (
            <p className="text-[11px] text-textSecondary">
              {strings.card.finished} ·{" "}
              <span
                className={
                  bout.winner === "rojo" ? "text-danger-400" : "text-primary-400"
                }
              >
                {bout.gallos[bout.winner].name}
              </span>
            </p>
          )}
        </div>
      </div>
      <Badge tone={statusBadge.tone} dot={bout.status === "live"}>
        {statusBadge.label}
      </Badge>
    </li>
  );
}

function GalloInline({ color, name }: { color: GalloColor; name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-1.5 h-1.5 rounded-full ${COLOR_DOT[color]}`} />
      <span>{name}</span>
    </span>
  );
}

function renderStatus(
  status: BoutStatus,
  strings: ReturnType<typeof useI18n>["strings"],
): { label: string; tone: BadgeTone } {
  switch (status) {
    case "live":
      return { label: strings.status.live, tone: "live" };
    case "locked":
      return { label: strings.status.locked, tone: "locked" };
    case "settled":
      return { label: strings.status.settled, tone: "settled" };
    case "scheduled":
    default:
      return { label: strings.status.scheduled, tone: "scheduled" };
  }
}
