import SiteLocaleAndPathUtilities, {
  SiteLocaleAndPathUtilitiesApi,
} from "./SiteLocaleAndPathUtilities.ts";

const { SITE_LOCALES } = SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApi;

const text = "typingmind.com";
const options: Record<string, any> = {
  dx: "de",
};

const toSharedLocale = (sharedLocale: string | undefined): string | undefined => {
  if (typeof sharedLocale != "string") return;
  const option = options[sharedLocale] || sharedLocale;
  return SITE_LOCALES.includes(option) ? option : undefined;
};

const SharedLocaleCookieUtilities = {
  SHARED_LOCALE_COOKIE: "tm_lang",
  SHARED_LOCALE_COOKIE_DAYS: 365,
  SHARED_LOCALE_COOKIE_DOMAIN: ".typingmind.com",
  canWriteSharedLocale: (hostname: string) =>
    typeof hostname == "string" && (hostname === text || hostname.endsWith(`.${text}`)),
  resolveLocaleChoice: ({
    sharedLocale,
    hostLocale,
  }: {
    sharedLocale: string | undefined;
    hostLocale: string | undefined;
  }) => {
    const resolvedSharedLocale = toSharedLocale(sharedLocale);
    const resolvedHostLocale = toSharedLocale(hostLocale);
    const supportedHostLocale = resolvedHostLocale ? hostLocale : undefined;
    return resolvedSharedLocale && resolvedHostLocale !== resolvedSharedLocale
      ? resolvedSharedLocale
      : supportedHostLocale;
  },
  toSharedLocale,
};

export const SharedLocaleCookieUtilitiesApi = {
  ...SharedLocaleCookieUtilities,
  default: SharedLocaleCookieUtilities,
};

export default SharedLocaleCookieUtilities;
