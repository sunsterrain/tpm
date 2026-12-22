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
function formatDateParts(date, value2 = false, value3 = false) {
  const date2 = date.getDate();
  const item = items[date.getMonth()];
  const fullYear = date.getFullYear();
  const hours = date.getHours();
  let minutes = date.getMinutes();
  if (minutes < 10) {
    minutes = `0${minutes}`;
  }
  if (value2) {
    return `${value2} at ${hours}:${minutes}`;
  }
  if (value3) {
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
  const value5 = Math.floor(minutes / 60);
  const value6 = Math.floor(value5 / 24);
  const value7 = Math.floor(value6 / 7);
  const value8 = Math.floor(value7 / 52);
  const matches = date.toDateString() === date3.toDateString();
  const matches2 = date2.toDateString() === date3.toDateString();
  const matches3 = date.getFullYear() === date3.getFullYear();
  if (format === "short") {
    if (seconds <= 60) return "1m";
    else if (minutes < 60) return `${minutes}m`;
    else if (value5 < 24) return `${value5}h`;
    else if (value6 < 7) return `${value6}d`;
    else if (value6 < 14) return "1w";
    else if (value6 < 21) return `${value7}w`;
    else if (value7 < 52) return `${value7}w`;
    else if (value8 < 2) return "1y";
    else return `${value8}y`;
  }
  const localeAlias = resolveLocaleAlias(i18n?.locale);
  const isMissing = !Number.isNaN(date3.getTime());
  if (localeAlias !== "en" && isMissing)
    return (function ({ locale, date, elapsed }) {
      const callback2Result = getCachedFormatter({
        Formatter: Intl.RelativeTimeFormat,
        locale,
        options: {
          numeric: "auto",
        },
      });
      const { seconds, minutes, isToday, isYesterday, isThisYear } = elapsed;
      if (seconds < 5) return callback2Result.format(0, "second");
      if (seconds < 60) return callback2Result.format(-seconds, "second");
      if (seconds < 90) return callback2Result.format(-1, "minute");
      if (minutes < 60) return callback2Result.format(-minutes, "minute");
      const value9 = getCachedFormatter({
        Formatter: Intl.DateTimeFormat,
        locale,
        options: {
          hour: "numeric",
          minute: "2-digit",
        },
      }).format(date);
      if (isToday) {
        return `${callback2Result.format(0, "day")} ${value9}`;
      }
      if (isYesterday) {
        return `${callback2Result.format(-1, "day")} ${value9}`;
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
