import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
const t = {
    exports: {}
  },
  exports = t.exports;
let {
    SITE_LOCALES
  } = SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport,
  a = "typingmind.com",
  n = {
    dx: "de"
  },
  i = e => {
    if ("string" != typeof e) return;
    let t = n[e] || e;
    return SITE_LOCALES.includes(t) ? t : void 0;
  };
t.exports = {
  SHARED_LOCALE_COOKIE: "tm_lang",
  SHARED_LOCALE_COOKIE_DAYS: 365,
  SHARED_LOCALE_COOKIE_DOMAIN: ".typingmind.com",
  canWriteSharedLocale: e => "string" == typeof e && (e === a || e.endsWith(`.${a}`)),
  resolveLocaleChoice: ({
    sharedLocale,
    hostLocale
  }) => {
    let r = i(sharedLocale),
      o = i(hostLocale),
      a = o ? hostLocale : void 0;
    return r && o !== r ? r : a;
  },
  toSharedLocale: i
};
const SharedLocaleCookieUtilities = t.exports;
const SharedLocaleCookieUtilitiesApi = {
  ...t.exports,
  default: SharedLocaleCookieUtilities
};
export { SharedLocaleCookieUtilitiesApi };
export { SharedLocaleCookieUtilities as default };
