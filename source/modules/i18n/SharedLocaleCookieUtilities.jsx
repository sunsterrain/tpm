import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
const options = {
    exports: {},
  },
  exports = options.exports;
let { SITE_LOCALES } =
    SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport,
  text = "typingmind.com",
  options2 = {
    dx: "de",
  },
  callback = (text2) => {
    if ("string" != typeof text2) return;
    let options2Entry = options2[text2] || text2;
    return SITE_LOCALES.includes(options2Entry) ? options2Entry : void 0;
  };
options.exports = {
  SHARED_LOCALE_COOKIE: "tm_lang",
  SHARED_LOCALE_COOKIE_DAYS: 365,
  SHARED_LOCALE_COOKIE_DOMAIN: ".typingmind.com",
  canWriteSharedLocale: (text2) =>
    "string" == typeof text2 && (text2 === text || text2.endsWith(`.${text}`)),
  resolveLocaleChoice: ({ sharedLocale, hostLocale }) => {
    let callbackResult = callback(sharedLocale),
      callbackResult2 = callback(hostLocale),
      value = callbackResult2 ? hostLocale : void 0;
    return callbackResult && callbackResult2 !== callbackResult
      ? callbackResult
      : value;
  },
  toSharedLocale: callback,
};
const SharedLocaleCookieUtilities = options.exports;
const SharedLocaleCookieUtilitiesApi = {
  ...options.exports,
  default: SharedLocaleCookieUtilities,
};
export { SharedLocaleCookieUtilitiesApi };
export { SharedLocaleCookieUtilities as default };
