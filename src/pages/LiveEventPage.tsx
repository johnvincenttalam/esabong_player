import { Link } from "react-router-dom";
import { EventView } from "@/components/event/EventView";
import { useSelfExclusionStatus } from "@/store/useLimitsStore";
import { useI18n } from "@/i18n";

export function LiveEventPage() {
  const status = useSelfExclusionStatus();
  const { strings } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      {status.active && (
        <div className="rounded-2xl bg-danger/10 border border-danger/40 px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
            <div>
              <p className="text-sm font-semibold text-danger-400">
                {strings.limitsPage.bannerTitle}
              </p>
              <p className="text-[11px] text-textSecondary">
                {strings.limitsPage.blockedBet}
              </p>
            </div>
          </div>
          <Link
            to="/account/limits"
            className="text-xs font-semibold text-danger-400 hover:text-danger-400/80 underline underline-offset-2 shrink-0"
          >
            {strings.limitsPage.bannerCta}
          </Link>
        </div>
      )}
      <EventView />
    </div>
  );
}
