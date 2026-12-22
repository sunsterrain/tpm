import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
let { SITE_LOCALES } =
    SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport,
  text = "typingmind.com",
  options = {
    dx: "de",
  },
  callback = (text2) => {
    if (typeof text2 != "string") return;
    let option = options[text2] || text2;
    return SITE_LOCALES.includes(option) ? option : undefined;
  };
const SharedLocaleCookieUtilities = {
  SHARED_LOCALE_COOKIE: "tm_lang",
  SHARED_LOCALE_COOKIE_DAYS: 365,
  SHARED_LOCALE_COOKIE_DOMAIN: ".typingmind.com",
  canWriteSharedLocale: (text2) =>
    typeof text2 == "string" && (text2 === text || text2.endsWith(`.${text}`)),
  resolveLocaleChoice: ({ sharedLocale, hostLocale }) => {
    let callbackResult = callback(sharedLocale),
      callbackResult2 = callback(hostLocale),
      value = callbackResult2 ? hostLocale : undefined;
    return callbackResult && callbackResult2 !== callbackResult
      ? callbackResult
      : value;
  },
  toSharedLocale: callback,
};
const SharedLocaleCookieUtilitiesApi = {
  ...SharedLocaleCookieUtilities,
  default: SharedLocaleCookieUtilities,
};
export { SharedLocaleCookieUtilitiesApi };
export { SharedLocaleCookieUtilities as default };
