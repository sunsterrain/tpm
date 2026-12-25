import SiteLocaleAndPathUtilities, {
  SiteLocaleAndPathUtilitiesApi,
} from "./SiteLocaleAndPathUtilities.js";

const { SITE_LOCALES } =
  SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApi;

const text = "typingmind.com";
const options = {
  dx: "de",
};

const toSharedLocale = (sharedLocale) => {
  if (typeof sharedLocale != "string") return;
  const option = options[sharedLocale] || sharedLocale;
  return SITE_LOCALES.includes(option) ? option : undefined;
};

const SharedLocaleCookieUtilities = {
  SHARED_LOCALE_COOKIE: "tm_lang",
  SHARED_LOCALE_COOKIE_DAYS: 365,
  SHARED_LOCALE_COOKIE_DOMAIN: ".typingmind.com",
  canWriteSharedLocale: (hostname) =>
    typeof hostname == "string" &&
    (hostname === text || hostname.endsWith(`.${text}`)),
  resolveLocaleChoice: ({ sharedLocale, hostLocale }) => {
    const toSharedLocaleResult = toSharedLocale(sharedLocale);
    const callbackResult2 = toSharedLocale(hostLocale);
    const hostLocale2 = callbackResult2 ? hostLocale : undefined;
    return toSharedLocaleResult && callbackResult2 !== toSharedLocaleResult
      ? toSharedLocaleResult
      : hostLocale2;
  },
  toSharedLocale,
};

export const SharedLocaleCookieUtilitiesApi = {
  ...SharedLocaleCookieUtilities,
  default: SharedLocaleCookieUtilities,
};

export default SharedLocaleCookieUtilities;
