import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./i18n/SiteLocaleAndPathUtilities.jsx";
import { SharedLocaleCookieUtilitiesApi as SharedLocaleCookieUtilitiesApiImport } from "./i18n/SharedLocaleCookieUtilities.jsx";
import { RuntimeEnvironmentApi as RuntimeEnvironmentApiImport } from "./state/RuntimeEnvironment.jsx";
let LocaleCookieApi;
var JsCookie = JsCookieImport,
  SiteLocaleAndPathUtilitiesApi = SiteLocaleAndPathUtilitiesApiImport,
  SharedLocaleCookieUtilitiesApi = SharedLocaleCookieUtilitiesApiImport,
  RuntimeEnvironmentApi = RuntimeEnvironmentApiImport;
let n = () => (0, RuntimeEnvironmentApi.m)(window.location.origin),
  i = e => {
    let a = JsCookie.f.get(SiteLocaleAndPathUtilitiesApi.SITE_LOCALE_COOKIE);
    (a === e || (0, SharedLocaleCookieUtilitiesApi.toSharedLocale)(a) !== e) && JsCookie.f.set(SiteLocaleAndPathUtilitiesApi.SITE_LOCALE_COOKIE, e, {
      expires: SiteLocaleAndPathUtilitiesApi.SITE_LOCALE_COOKIE_DAYS
    });
  },
  p = e => {
    let r = (0, SharedLocaleCookieUtilitiesApi.toSharedLocale)(e);
    r && n() && (0, SharedLocaleCookieUtilitiesApi.canWriteSharedLocale)(window.location.hostname) && JsCookie.f.set(SharedLocaleCookieUtilitiesApi.SHARED_LOCALE_COOKIE, r, {
      expires: SharedLocaleCookieUtilitiesApi.SHARED_LOCALE_COOKIE_DAYS,
      domain: SharedLocaleCookieUtilitiesApi.SHARED_LOCALE_COOKIE_DOMAIN,
      path: "/",
      sameSite: "lax",
      secure: true
    });
  },
  s = e => {
    let t = e.toLowerCase(),
      o = SiteLocaleAndPathUtilitiesApi.SITE_LOCALES.find(e => e.toLowerCase() === t);
    if (o) return o;
    let [a] = t.split("-");
    return SiteLocaleAndPathUtilitiesApi.SITE_LOCALES.find(e => e.toLowerCase().split("-")[0] === a);
  };
LocaleCookieApi = {
  v: () => {
    for (let e of navigator.languages?.length > 0 ? navigator.languages : [navigator.language].filter(Boolean)) {
      let t = s(e);
      if (t) return t;
    }
    return SiteLocaleAndPathUtilitiesApi.DEFAULT_SITE_LOCALE;
  },
  D: () => {
    let e = JsCookie.f.get(SiteLocaleAndPathUtilitiesApi.SITE_LOCALE_COOKIE);
    return n() ? (0, SharedLocaleCookieUtilitiesApi.resolveLocaleChoice)({
      sharedLocale: JsCookie.f.get(SharedLocaleCookieUtilitiesApi.SHARED_LOCALE_COOKIE),
      hostLocale: e
    }) : e;
  },
  V: i,
  K: e => {
    i(e), p(e);
  },
  t: p
};
export { LocaleCookieApi };
