import { motion } from "framer-motion";
import { SUPPORTED_LOCALES, useI18n } from "@/i18n";

export function LanguageToggle() {
  const { locale, setLocale, strings } = useI18n();

  return (
    <div
      className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-muted/40"
      role="group"
      aria-label={strings.app.languageLabel}
    >
      {SUPPORTED_LOCALES.map((opt) => {
        const active = locale === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLocale(opt.id)}
            aria-pressed={active}
            title={opt.label}
            className={[
              "relative px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider",
              "transition-colors duration-150",
              active ? "text-slate-950" : "text-textSecondary hover:text-textPrimary",
            ].join(" ")}
          >
            {active && (
              <motion.span
                layoutId="lang-toggle-active"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{opt.short}</span>
          </button>
        );
      })}
    </div>
  );
}
