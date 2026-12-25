import { de, zhCN, vi, el, fr, it, ru, uk, es, pt, lb } from "date-fns/locale";
import { resolveStoredLocale } from "../../i18n/LocaleCookie.js";
import { format } from "date-fns";

const dateFnsLocales = {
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

export const formatLocalizedDate = (date, dateFormat) => {
  const storedLocale = resolveStoredLocale();
  return format(date, dateFormat, {
    locale: dateFnsLocales[storedLocale?.replace("-", "")],
  });
};
