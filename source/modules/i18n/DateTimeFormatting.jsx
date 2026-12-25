import { resolveLocaleAlias } from "../Localization.jsx";
const items = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
function formatDateParts(date, dayLabel = false, hideYear = false) {
  const date2 = date.getDate();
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
    return `${date2} ${item} at ${hours}:${minutes}`;
  }
  return `${date2} ${item} ${fullYear}. at ${hours}:${minutes}`;
}
const map = new Map();
function getCachedFormatter({ Formatter, locale, options }) {
  const text = `${Formatter.name}:${locale}:${JSON.stringify(options)}`;
  if (!map.has(text)) {
    map.set(text, new Formatter([locale, "en"], options));
  }
  return map.get(text);
}
function DateTimeFormatting(props, i18n) {
  if (!props) return null;
  const format = i18n?.format;
  const date3 = typeof props == "object" ? props : new Date(props);
  const date = new Date();
  const date2 = new Date(date - 864e5);
  const seconds = Math.round((date - date3) / 1e3);
  const minutes = Math.round(seconds / 60);
  const elapsedHours = Math.floor(minutes / 60);
  const elapsedDays = Math.floor(elapsedHours / 24);
  const elapsedWeeks = Math.floor(elapsedDays / 7);
  const elapsedYears = Math.floor(elapsedWeeks / 52);
  const matches = date.toDateString() === date3.toDateString();
  const matches2 = date2.toDateString() === date3.toDateString();
  const matches3 = date.getFullYear() === date3.getFullYear();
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
  const isMissing = !Number.isNaN(date3.getTime());
  if (localeAlias !== "en" && isMissing)
    return (function ({ locale, date, elapsed }) {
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
    })({
      locale: localeAlias,
      date: date3,
      elapsed: {
        seconds,
        minutes,
        isToday: matches,
        isYesterday: matches2,
        isThisYear: matches3,
      },
    });
  if (seconds < 5) return "now";
  if (seconds < 60) return `${seconds} seconds ago`;
  if (seconds < 90) return "about a minute ago";
  if (minutes < 60) return `${minutes} minutes ago`;
  if (matches) return formatDateParts(date3, "Today");
  else if (matches2) return formatDateParts(date3, "Yesterday");
  else if (matches3) return formatDateParts(date3, false, true);
  return formatDateParts(date3);
}
export { DateTimeFormatting };
