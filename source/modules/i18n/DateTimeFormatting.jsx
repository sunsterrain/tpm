import { resolveLocaleAlias } from "../Localization.jsx";
let items = [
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
function callback(value, value2 = false, value3 = false) {
  let value4 = value.getDate(),
    item = items[value.getMonth()],
    value5 = value.getFullYear(),
    value6 = value.getHours(),
    value7 = value.getMinutes();
  return (value7 < 10 && (value7 = `0${value7}`), value2)
    ? `${value2} at ${value6}:${value7}`
    : value3
      ? `${value4} ${item} at ${value6}:${value7}`
      : `${value4} ${item} ${value5}. at ${value6}:${value7}`;
}
let map = new Map();
function callback2({ Formatter, locale, options }) {
  let text = `${Formatter.name}:${locale}:${JSON.stringify(options)}`;
  map.has(text) || map.set(text, new Formatter([locale, "en"], options));
  return map.get(text);
}
function DateTimeFormatting(props, value) {
  if (!props) return null;
  let format = value?.format,
    value2 = "object" == typeof props ? props : new Date(props),
    date = new Date(),
    date2 = new Date(date - 864e5),
    value3 = Math.round((date - value2) / 1e3),
    value4 = Math.round(value3 / 60),
    value5 = Math.floor(value4 / 60),
    value6 = Math.floor(value5 / 24),
    value7 = Math.floor(value6 / 7),
    value8 = Math.floor(value7 / 52),
    matches = date.toDateString() === value2.toDateString(),
    matches2 = date2.toDateString() === value2.toDateString(),
    matches3 = date.getFullYear() === value2.getFullYear();
  if ("short" === format)
    if (value3 <= 60) return "1m";
    else if (value4 < 60) return `${value4}m`;
    else if (value5 < 24) return `${value5}h`;
    else if (value6 < 7) return `${value6}d`;
    else if (value6 < 14) return "1w";
    else if (value6 < 21) return `${value7}w`;
    else if (value7 < 52) return `${value7}w`;
    else if (value8 < 2) return "1y";
    else return `${value8}y`;
  let localeAlias = resolveLocaleAlias(value?.locale),
    isMissing = !Number.isNaN(value2.getTime());
  if ("en" !== localeAlias && isMissing)
    return (function ({ locale, date: date3, elapsed }) {
      let callback2Result = callback2({
          Formatter: Intl.RelativeTimeFormat,
          locale,
          options: {
            numeric: "auto",
          },
        }),
        { seconds, minutes, isToday, isYesterday, isThisYear } = elapsed;
      if (seconds < 5) return callback2Result.format(0, "second");
      if (seconds < 60) return callback2Result.format(-seconds, "second");
      if (seconds < 90) return callback2Result.format(-1, "minute");
      if (minutes < 60) return callback2Result.format(-minutes, "minute");
      let value9 = callback2({
        Formatter: Intl.DateTimeFormat,
        locale,
        options: {
          hour: "numeric",
          minute: "2-digit",
        },
      }).format(date3);
      return isToday
        ? `${callback2Result.format(0, "day")} ${value9}`
        : isYesterday
          ? `${callback2Result.format(-1, "day")} ${value9}`
          : callback2({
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
            }).format(date3);
    })({
      locale: localeAlias,
      date: value2,
      elapsed: {
        seconds: value3,
        minutes: value4,
        isToday: matches,
        isYesterday: matches2,
        isThisYear: matches3,
      },
    });
  if (value3 < 5) return "now";
  if (value3 < 60) return `${value3} seconds ago`;
  if (value3 < 90) return "about a minute ago";
  if (value4 < 60) return `${value4} minutes ago`;
  if (matches) return callback(value2, "Today");
  else if (matches2) return callback(value2, "Yesterday");
  else if (matches3) return callback(value2, false, true);
  return callback(value2);
}
export { DateTimeFormatting };
