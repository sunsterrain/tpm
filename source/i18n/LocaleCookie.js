import Cookies from "js-cookie";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.js";
import SharedLocaleCookieUtilities from "./SharedLocaleCookieUtilities.js";
import { isOwnAppUrl } from "../services/browser/RuntimeEnvironment.js";

const isOwnOrigin = () => isOwnAppUrl(window.location.origin);
export const syncSiteLocaleCookie = (siteLocale) => {
  const savedLocale = Cookies.get(
    SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE,
  );
  if (
    savedLocale === siteLocale ||
    SharedLocaleCookieUtilities.toSharedLocale(savedLocale) !== siteLocale
  ) {
    Cookies.set(SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE, siteLocale, {
      expires: SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE_DAYS,
    });
  }
};

export const setSharedLocaleCookie = (sharedLocaleCookie) => {
  const sharedLocale =
    SharedLocaleCookieUtilities.toSharedLocale(sharedLocaleCookie);
  if (
    sharedLocale &&
    isOwnOrigin() &&
    SharedLocaleCookieUtilities.canWriteSharedLocale(window.location.hostname)
  ) {
    Cookies.set(
      SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE,
      sharedLocale,
      {
        expires: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DAYS,
        domain: SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE_DOMAIN,
        path: "/",
        sameSite: "lax",
        secure: true,
      },
    );
  }
};

const normalizeSiteLocale = (text) => {
  const lowerCased = text.toLowerCase();
  const found = SiteLocaleAndPathUtilities.SITE_LOCALES.find(
    (item) => item.toLowerCase() === lowerCased,
  );
  if (found) return found;
  const [languageCode] = lowerCased.split("-");
  return SiteLocaleAndPathUtilities.SITE_LOCALES.find(
    (item) => item.toLowerCase().split("-")[0] === languageCode,
  );
};

export const detectBrowserLocale = () => {
  for (const language of navigator.languages?.length > 0
    ? navigator.languages
    : [navigator.language].filter(Boolean)) {
    const normalizedSiteLocale = normalizeSiteLocale(language);
    if (normalizedSiteLocale) return normalizedSiteLocale;
  }
  return SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
};

export const resolveStoredLocale = () => {
  const hostLocale = Cookies.get(SiteLocaleAndPathUtilities.SITE_LOCALE_COOKIE);
  return isOwnOrigin()
    ? SharedLocaleCookieUtilities.resolveLocaleChoice({
        sharedLocale: Cookies.get(
          SharedLocaleCookieUtilities.SHARED_LOCALE_COOKIE,
        ),
        hostLocale,
      })
    : hostLocale;
};

export const setLocaleCookies = (sharedLocaleCookie) => {
  syncSiteLocaleCookie(sharedLocaleCookie);
  setSharedLocaleCookie(sharedLocaleCookie);
};
