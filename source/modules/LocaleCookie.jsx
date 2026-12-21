import JsCookieJsCookie from "js-cookie";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
import SharedLocaleCookieUtilities from "./i18n/SharedLocaleCookieUtilities.jsx";
import { RuntimeEnvironment_m } from "./state/RuntimeEnvironment.jsx";
let n = () => RuntimeEnvironment_m(window.location.origin),
  i = e => {
    let a = JsCookieJsCookie.get(SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE);
    (a === e || (0, SharedLocaleCookieUtilities.toSharedLocale)(a) !== e) && JsCookieJsCookie.set(SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE, e, {
      expires: SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE_DAYS
    });
  },
  p = e => {
    let r = (0, SharedLocaleCookieUtilities.toSharedLocale)(e);
    r && n() && (0, SharedLocaleCookieUtilities.canWriteSharedLocale)(window.location.hostname) && JsCookieJsCookie.set(SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE, r, {
      expires: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DAYS,
      domain: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DOMAIN,
      path: "/",
      sameSite: "lax",
      secure: true
    });
  },
  s = e => {
    let t = e.toLowerCase(),
      o = SiteLocaleAndPathUtilities.SITE_LOCALES.find(e => e.toLowerCase() === t);
    if (o) return o;
    let [a] = t.split("-");
    return SiteLocaleAndPathUtilities.SITE_LOCALES.find(e => e.toLowerCase().split("-")[0] === a);
  };
const LocaleCookie_v = () => {
  for (let e of navigator.languages?.length > 0 ? navigator.languages : [navigator.language].filter(Boolean)) {
    let t = s(e);
    if (t) return t;
  }
  return SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
};
const LocaleCookie_D = () => {
  let e = JsCookieJsCookie.get(SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE);
  return n() ? (0, SharedLocaleCookieUtilities.resolveLocaleChoice)({
    sharedLocale: JsCookieJsCookie.get(SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE),
    hostLocale: e
  }) : e;
};
const LocaleCookie_K = e => {
  i(e), p(e);
};
export { LocaleCookie_D, LocaleCookie_v, i as V, LocaleCookie_K, p as t };
