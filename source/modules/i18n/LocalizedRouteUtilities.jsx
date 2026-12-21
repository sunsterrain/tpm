import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import { SharedLocaleCookieUtilitiesApi as SharedLocaleCookieUtilitiesApiImport } from "./SharedLocaleCookieUtilities.jsx";
import SharedLocaleCookieUtilities from "./SharedLocaleCookieUtilities.jsx";
const t = {
    exports: {},
  },
  exports = t.exports;
let { DEFAULT_SITE_LOCALE } =
    SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport,
  { toSharedLocale } =
    SharedLocaleCookieUtilities ?? SharedLocaleCookieUtilitiesApiImport,
  i = ["api", "manage", "signup"],
  a = ["feedback.typingmind.com", "typingmind.com", "www.typingmind.com"],
  l = ["/changelog", "/changelog/"];
t.exports = {
  localizeCrossSiteURL: (e, t) => {
    let s = toSharedLocale(t),
      o = ((e) => {
        if ("string" != typeof e || !/^https?:\/\//i.test(e)) return null;
        try {
          return new URL(e);
        } catch {
          return null;
        }
      })(e);
    return (
      (s &&
        s !== DEFAULT_SITE_LOCALE &&
        o &&
        ("custom.typingmind.com" === o.hostname
          ? (({ url, locale }) => {
              let [, s] = url.pathname.split("/");
              if (i.includes(s) || toSharedLocale(s)) return null;
              let n =
                "/" === url.pathname
                  ? `/${locale}`
                  : `/${locale}${url.pathname}`;
              return `${url.origin}${n}${url.search}${url.hash}`;
            })({
              url: o,
              locale: s,
            })
          : (({ url, locale }) => {
              if (!(a.includes(url.hostname) && l.includes(url.pathname)))
                return null;
              let s = url.pathname.endsWith("/") ? "/" : "";
              return `https://feedback.typingmind.com/changelog/${locale}${s}${url.search}${url.hash}`;
            })({
              url: o,
              locale: s,
            }))) ||
      e
    );
  },
};
const LocalizedRouteUtilities = t.exports;
export { LocalizedRouteUtilities as default };
