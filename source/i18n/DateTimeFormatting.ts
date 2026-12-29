import type { I18n } from "@lingui/core";
import type { DateValue } from "../shared/types";
import { resolveLocaleAlias } from "./Localization.ts";

const items = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDateParts(date: any, dayLabel: string | false = false, hideYear = false) {
  const dayOfMonth = date.getDate();
  const item = items[date.getMonth()];
  const fullYear = date.getFullYear();
  const hours = date.getHours();
  let minutes = date.getMinutes();
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  if (dayLabel) {
    return `${dayLabel} at ${hours}:${minutes}`;
  }
  if (hideYear) {
    return `${dayOfMonth} ${item} at ${hours}:${minutes}`;
  }
  return `${dayOfMonth} ${item} ${fullYear}. at ${hours}:${minutes}`;
}

const map = new Map<any, any>();
function getCachedFormatter({
  Formatter,
  locale,
  options,
}: {
  Formatter: any;
  locale: string;
  options: Record<string, any>;
}) {
  const text = `${Formatter.name}:${locale}:${JSON.stringify(options)}`;
  if (!map.has(text)) {
    map.set(text, new Formatter([locale, "en"], options));
  }
  return map.get(text);
}

function formatRelativeOrFullDate({
  locale,
  date,
  elapsed,
}: {
  locale: string;
  date: DateValue | null | undefined;
  elapsed: {
    seconds: number;
    minutes: number;
    isToday: boolean;
    isYesterday: boolean;
    isThisYear: boolean;
  };
}) {
  const cachedFormatter = getCachedFormatter({
    Formatter: Intl.RelativeTimeFormat,
    locale,
    options: {
      numeric: "auto",
    },
  });
  const { seconds, minutes, isToday, isYesterday, isThisYear } = elapsed;
  if (seconds < 5) return cachedFormatter.format(0, "second");
  if (seconds < 60) return cachedFormatter.format(-seconds, "second");
  if (seconds < 90) return cachedFormatter.format(-1, "minute");
  if (minutes < 60) return cachedFormatter.format(-minutes, "minute");
  const formattedTime = getCachedFormatter({
    Formatter: Intl.DateTimeFormat,
    locale,
    options: {
      hour: "numeric",
      minute: "2-digit",
    },
  }).format(date);
  if (isToday) {
    return `${cachedFormatter.format(0, "day")} ${formattedTime}`;
  }
  if (isYesterday) {
    return `${cachedFormatter.format(-1, "day")} ${formattedTime}`;
  }
  return getCachedFormatter({
    Formatter: Intl.DateTimeFormat,
    locale,
    options: {
      day: "numeric",
      month: "short",
      ...(isThisYear
        ? {}
        : {
            year: "numeric",
          }),
      hour: "numeric",
      minute: "2-digit",
    },
  }).format(date);
}

export function DateTimeFormatting(props: any, i18n: any) {
  if (!props) return null;
  const format = i18n?.format;
  const targetDate = typeof props == "object" ? props : new Date(props);
  const date: any = new Date();
  const yesterday = new Date(date - 864e5);
  const seconds = Math.round((date - targetDate) / 1e3);
  const minutes = Math.round(seconds / 60);
  const elapsedHours = Math.floor(minutes / 60);
  const elapsedDays = Math.floor(elapsedHours / 24);
  const elapsedWeeks = Math.floor(elapsedDays / 7);
  const elapsedYears = Math.floor(elapsedWeeks / 52);
  const matches = date.toDateString() === targetDate.toDateString();
  const isYesterday = yesterday.toDateString() === targetDate.toDateString();
  const isThisYear = date.getFullYear() === targetDate.getFullYear();
  if (format === "short") {
    if (seconds <= 60) return "1m";
    else if (minutes < 60) return `${minutes}m`;
    else if (elapsedHours < 24) return `${elapsedHours}h`;
    else if (elapsedDays < 7) return `${elapsedDays}d`;
    else if (elapsedDays < 14) return "1w";
    else if (elapsedDays < 21) return `${elapsedWeeks}w`;
    else if (elapsedWeeks < 52) return `${elapsedWeeks}w`;
    else if (elapsedYears < 2) return "1y";
    else return `${elapsedYears}y`;
  }
  const localeAlias = resolveLocaleAlias(i18n?.locale);
  const isMissing = !Number.isNaN(targetDate.getTime());
  if (localeAlias !== "en" && isMissing)
    return formatRelativeOrFullDate({
      locale: localeAlias,
      date: targetDate,
      elapsed: {
        seconds,
        minutes,
        isToday: matches,
        isYesterday,
        isThisYear,
      },
    });
  if (seconds < 5) return "now";
  if (seconds < 60) return `${seconds} seconds ago`;
  if (seconds < 90) return "about a minute ago";
  if (minutes < 60) return `${minutes} minutes ago`;
  if (matches) return formatDateParts(targetDate, "Today");
  else if (isYesterday) return formatDateParts(targetDate, "Yesterday");
  else if (isThisYear) return formatDateParts(targetDate, false, true);
  return formatDateParts(targetDate);
}
