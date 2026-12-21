import { LocalizationSection2 as LocalizationSection2Import } from "../Localization.jsx";
let DateTimeFormattingApi;
var LocalizationSection2 = LocalizationSection2Import;
let s = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function n(e, t = false, r = false) {
  let i = e.getDate(),
    a = s[e.getMonth()],
    l = e.getFullYear(),
    d = e.getHours(),
    o = e.getMinutes();
  return (o < 10 && (o = `0${o}`), t) ? `${t} at ${d}:${o}` : r ? `${i} ${a} at ${d}:${o}` : `${i} ${a} ${l}. at ${d}:${o}`;
}
let r = new Map();
function i({
  Formatter,
  locale,
  options
}) {
  let n = `${Formatter.name}:${locale}:${JSON.stringify(options)}`;
  return r.has(n) || r.set(n, new Formatter([locale, "en"], options)), r.get(n);
}
DateTimeFormattingApi = {
  f: function (e, s) {
    if (!e) return null;
    let r = s?.format,
      a = "object" == typeof e ? e : new Date(e),
      date = new Date(),
      date2 = new Date(date - 864e5),
      o = Math.round((date - a) / 1e3),
      c = Math.round(o / 60),
      u = Math.floor(c / 60),
      m = Math.floor(u / 24),
      x = Math.floor(m / 7),
      f = Math.floor(x / 52),
      h = date.toDateString() === a.toDateString(),
      p = date2.toDateString() === a.toDateString(),
      j = date.getFullYear() === a.getFullYear();
    if ("short" === r) if (o <= 60) return "1m";else if (c < 60) return `${c}m`;else if (u < 24) return `${u}h`;else if (m < 7) return `${m}d`;else if (m < 14) return "1w";else if (m < 21) return `${x}w`;else if (x < 52) return `${x}w`;else if (f < 2) return "1y";else return `${f}y`;
    let g = (0, LocalizationSection2.f)(s?.locale),
      b = !Number.isNaN(a.getTime());
    if ("en" !== g && b) return function ({
      locale,
      date: t,
      elapsed
    }) {
      let n = i({
          Formatter: Intl.RelativeTimeFormat,
          locale,
          options: {
            numeric: "auto"
          }
        }),
        {
          seconds,
          minutes,
          isToday,
          isYesterday,
          isThisYear
        } = elapsed;
      if (seconds < 5) return n.format(0, "second");
      if (seconds < 60) return n.format(-seconds, "second");
      if (seconds < 90) return n.format(-1, "minute");
      if (minutes < 60) return n.format(-minutes, "minute");
      let c = i({
        Formatter: Intl.DateTimeFormat,
        locale,
        options: {
          hour: "numeric",
          minute: "2-digit"
        }
      }).format(t);
      return isToday ? `${n.format(0, "day")} ${c}` : isYesterday ? `${n.format(-1, "day")} ${c}` : i({
        Formatter: Intl.DateTimeFormat,
        locale,
        options: {
          day: "numeric",
          month: "short",
          ...(isThisYear ? {} : {
            year: "numeric"
          }),
          hour: "numeric",
          minute: "2-digit"
        }
      }).format(t);
    }({
      locale: g,
      date: a,
      elapsed: {
        seconds: o,
        minutes: c,
        isToday: h,
        isYesterday: p,
        isThisYear: j
      }
    });
    if (o < 5) return "now";
    if (o < 60) return `${o} seconds ago`;
    if (o < 90) return "about a minute ago";
    if (c < 60) return `${c} minutes ago`;
    if (h) return n(a, "Today");else if (p) return n(a, "Yesterday");else if (j) return n(a, false, true);
    return n(a);
  }
};
export { DateTimeFormattingApi };
