import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { strings as esMX, type AppStrings } from "@/i18n/es-MX";
import { strings as enUS } from "@/i18n/en-US";

export type Locale = "es-MX" | "en-US";

export const SUPPORTED_LOCALES: Array<{ id: Locale; label: string; short: string }> = [
  { id: "es-MX", label: "Español (México)", short: "ES" },
  { id: "en-US", label: "English (US)", short: "EN" },
];

const stringsByLocale: Record<Locale, AppStrings> = {
  "es-MX": esMX,
  "en-US": enUS,
};

interface I18nState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set) => ({
      locale: "en-US",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: "pulseplay-i18n-v2",
      version: 2,
    },
  ),
);

export function useI18n() {
  const locale = useI18nStore((s) => s.locale);
  const setLocale = useI18nStore((s) => s.setLocale);
  const strings = stringsByLocale[locale];
  const formatNumber = (n: number) => n.toLocaleString(locale);
  return { locale, strings, setLocale, formatNumber };
}

export function useSyncDocumentLocale() {
  const locale = useI18nStore((s) => s.locale);
  const strings = stringsByLocale[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = strings.app.documentTitle;
  }, [locale, strings.app.documentTitle]);
}
