import JsCookieJsCookie from "js-cookie";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
import SharedLocaleCookieUtilities from "./i18n/SharedLocaleCookieUtilities.jsx";
import { isOwnAppUrl } from "./state/RuntimeEnvironment.jsx";
let callback = () => isOwnAppUrl(window.location.origin),
  syncSiteLocaleCookie = (value) => {
    let value2 = JsCookieJsCookie.get(
      SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE,
    );
    (value2 === value ||
      (0, SharedLocaleCookieUtilities.toSharedLocale)(value2) !== value) &&
      JsCookieJsCookie.set(
        SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE,
        value,
        {
          expires: SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE_DAYS,
        },
      );
  },
  setSharedLocaleCookie = (value) => {
    let value2 = (0, SharedLocaleCookieUtilities.toSharedLocale)(value);
    value2 &&
      callback() &&
      (0, SharedLocaleCookieUtilities.canWriteSharedLocale)(
        window.location.hostname,
      ) &&
      JsCookieJsCookie.set(
        SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE,
        value2,
        {
          expires: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DAYS,
          domain: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DOMAIN,
          path: "/",
          sameSite: "lax",
          secure: true,
        },
      );
  },
  callback2 = (text) => {
    let lowerCased = text.toLowerCase(),
      found = SiteLocaleAndPathUtilities.SITE_LOCALES.find(
        (item) => item.toLowerCase() === lowerCased,
      );
    if (found) return found;
    let [value] = lowerCased.split("-");
    return SiteLocaleAndPathUtilities.SITE_LOCALES.find(
      (item) => item.toLowerCase().split("-")[0] === value,
    );
  };
const detectBrowserLocale = () => {
  for (let item of navigator.languages?.length > 0
    ? navigator.languages
    : [navigator.language].filter(Boolean)) {
    let callback2Result = callback2(item);
    if (callback2Result) return callback2Result;
  }
  return SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
};
const resolveStoredLocale = () => {
  let value = JsCookieJsCookie.get(
    SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE,
  );
  return callback()
    ? (0, SharedLocaleCookieUtilities.resolveLocaleChoice)({
        sharedLocale: JsCookieJsCookie.get(
          SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE,
        ),
        hostLocale: value,
      })
    : value;
};
const setLocaleCookies = (value) => {
  syncSiteLocaleCookie(value);
  setSharedLocaleCookie(value);
};
export {
  resolveStoredLocale,
  detectBrowserLocale,
  syncSiteLocaleCookie,
  setLocaleCookies,
  setSharedLocaleCookie,
};
