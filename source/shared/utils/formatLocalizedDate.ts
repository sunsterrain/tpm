import { de, zhCN, vi, el, fr, it, ru, uk, es, pt, lb } from "date-fns/locale";
import { resolveStoredLocale } from "../../i18n/LocaleCookie.ts";
import { format } from "date-fns";

const dateFnsLocales: Record<string, Locale> = {
  de,
  zhCN,
  vi,
  el,
  fr,
  it,
  ru,
  uk,
  es,
  pt,
  lb,
};

export const formatLocalizedDate = (date: Date | number, dateFormat: string) => {
  const storedLocale = resolveStoredLocale()!;
  return format(date, dateFormat, {
    locale: dateFnsLocales[storedLocale?.replace("-", "")],
  });
};
