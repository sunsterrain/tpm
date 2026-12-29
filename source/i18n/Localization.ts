import { i18n } from "@lingui/core";
import SupportedLocaleCatalog from "./SupportedLocaleCatalog.ts";
import { isDevelopment, isOwnAppUrl } from "../services/browser/RuntimeEnvironment.ts";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.ts";

const options: Record<string, any> = {
  dx: "de",
  lb: "de-LU",
};

function readReferrerHost() {
  try {
    const hostname = window.document.referrer ? new URL(window.document.referrer).hostname : "";
    return hostname && hostname !== window.location.hostname ? hostname : null;
  } catch {
    return null;
  }
}

export const resolveLocaleAlias = (locale: string): string => options[locale] || locale || "en";
function createCatalogLoader(entries: Record<string, any>) {
  return {
    import: (key: string) => entries[key].module(),
  };
}

export async function loadLocale(locale: string) {
  try {
    console.log("Load locale", locale);
    if (SupportedLocaleCatalog.find((item) => item.locale === locale)) {
      const catalog = await createCatalogLoader({
        "locale/ar/messages.js": {
          id: () => 643268,
          module: () =>
            import("./messages/ArabicTranslations.ts").then(
              (module) => module.ArabicTranslationsApi,
            ),
        },
        "locale/de/messages.js": {
          id: () => 102035,
          module: () =>
            import("./messages/GermanFormalTranslations.ts").then(
              (module) => module.GermanFormalTranslationsApi,
            ),
        },
        "locale/dx/messages.js": {
          id: () => 553940,
          module: () =>
            import("./messages/GermanInformalTranslations.ts").then(
              (module) => module.GermanInformalTranslationsApi,
            ),
        },
        "locale/el/messages.js": {
          id: () => 881375,
          module: () =>
            import("./messages/GreekTranslations.ts").then((module) => module.GreekTranslationsApi),
        },
        "locale/en/messages.js": {
          id: () => 559501,
          module: () => import("./English.ts").then((module) => module.EnglishApi),
        },
        "locale/es/messages.js": {
          id: () => 796725,
          module: () =>
            import("./messages/SpanishTranslations.ts").then(
              (module) => module.SpanishTranslationsApi,
            ),
        },
        "locale/fr/messages.js": {
          id: () => 842784,
          module: () =>
            import("./messages/FrenchTranslations.ts").then(
              (module) => module.FrenchTranslationsApi,
            ),
        },
        "locale/it/messages.js": {
          id: () => 843841,
          module: () =>
            import("./messages/ItalianTranslations.ts").then(
              (module) => module.ItalianTranslationsApi,
            ),
        },
        "locale/ja/messages.js": {
          id: () => 213917,
          module: () =>
            import("./messages/JapaneseTranslations.ts").then(
              (module) => module.JapaneseTranslationsApi,
            ),
        },
        "locale/lb/messages.js": {
          id: () => 799933,
          module: () =>
            import("./messages/LuxembourgishTranslations.ts").then(
              (module) => module.LuxembourgishTranslationsApi,
            ),
        },
        "locale/nl/messages.js": {
          id: () => 219226,
          module: () =>
            import("./messages/DutchTranslations.ts").then((module) => module.DutchTranslationsApi),
        },
        "locale/pt/messages.js": {
          id: () => 12737,
          module: () =>
            import("./messages/PortugueseTranslations.ts").then(
              (module) => module.PortugueseTranslationsApi,
            ),
        },
        "locale/ru/messages.js": {
          id: () => 535063,
          module: () =>
            import("./messages/RussianTranslations.ts").then(
              (module) => module.RussianTranslationsApi,
            ),
        },
        "locale/uk/messages.js": {
          id: () => 194048,
          module: () =>
            import("./messages/UkrainianTranslations.ts").then(
              (module) => module.UkrainianTranslationsApi,
            ),
        },
        "locale/vi/messages.js": {
          id: () => 371722,
          module: () =>
            import("./messages/VietnameseTranslations.ts").then(
              (module) => module.VietnameseTranslationsApi,
            ),
        },
        "locale/zh-CN/messages.js": {
          id: () => 294651,
          module: () =>
            import("./messages/SimplifiedChineseTranslations.ts").then(
              (module) => module.SimplifiedChineseTranslationsApi,
            ),
        },
      }).import(`locale/${locale}/messages.js`);
      i18n.load(locale, catalog.messages);
      i18n.activate(locale, resolveLocaleAlias(locale));
      return true;
    }
    console.error("Locale not found", locale);
  } catch (error) {
    console.error("Failed to load locale", locale, error);
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
const FIRST_TOUCH_PREFIX = "first_";
const withFirstTouchPrefix = (keys: string[]) => keys.map((item) => FIRST_TOUCH_PREFIX + item);

const FIRST_TOUCH_UTM_KEYS = withFirstTouchPrefix(UTM_KEYS);
const FIRST_TOUCH_REF_KEYS = withFirstTouchPrefix(["ref"]);
const FIRST_TOUCH_STORAGE_KEY = "tm_first_touch";
const ATTRIBUTION_VALUE_PATTERN = /^[A-Za-z0-9_.~+ -]{1,100}$/;
const TRACKED_PATHS = ["/", "/pricing", "/mobile", "/chatgptbot", "/docs", "/refund"];

const PATH_TEMPLATES = [
  {
    pattern: /^\/share\/[^/]+$/,
    template: "/share/:id",
  },
  {
    pattern: /^\/artifacts\/[^/]+$/,
    template: "/artifacts/:id",
  },
  {
    pattern: /^\/characters\/[^/]+$/,
    template: "/characters/:id",
  },
  {
    pattern: /^\/plugins\/[^/]+$/,
    template: "/plugins/:id",
  },
  {
    pattern: /^\/r\/[^/]+$/,
    template: "/r/:code",
  },
];

const ATTRIBUTION_PATTERNS = {
  ...Object.fromEntries(
    [...UTM_KEYS, "ref", ...FIRST_TOUCH_UTM_KEYS, ...FIRST_TOUCH_REF_KEYS].map((item) => [
      item,
      ATTRIBUTION_VALUE_PATTERN,
    ]),
  ),
  landing_page: /^\/[A-Za-z0-9_.~+%:@\/-]{0,199}$/,
  landing_referrer: /^[A-Za-z0-9.-]{1,100}$/,
  landing_at: /^\d{4}-\d{2}-\d{2}$/,
};

const sanitizeAttribution = (input: any) => {
  if (!(input !== null && typeof input == "object" && !Array.isArray(input))) return null;
  const cleanAttribution: Record<string, any> = {};
  for (const [key, pattern] of Object.entries(ATTRIBUTION_PATTERNS)) {
    const rawValue = input[key];
    if (typeof rawValue != "string") continue;
    const trimmed = rawValue.trim();
    if (pattern.test(trimmed)) {
      cleanAttribution[key] = trimmed;
    }
  }
  return Object.keys(cleanAttribution).length > 0 ? cleanAttribution : null;
};

const toTrackedPath = (landingPath: string) => {
  if (typeof landingPath != "string" || !landingPath.startsWith("/")) return;
  const replaced = landingPath.split(/[?#]/)[0].replace(/(.)\/+$/, "$1");
  const pathWithoutLocale = SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(replaced);
  if (
    TRACKED_PATHS.includes(replaced) ||
    SiteLocaleAndPathUtilities.isLocalizedMarketingPath(pathWithoutLocale)
  )
    return replaced;
  const found = PATH_TEMPLATES.find(({ pattern }) => pattern.test(replaced));
  return found?.template || "/:other";
};

const isTrackedOrigin = () => isOwnAppUrl(window.location.origin) || isDevelopment();

const LAST_UTM_STORAGE_KEY = "tm_last_utm";
const FIRST_UTM_STORAGE_KEY = "tm_first_utm";
const FIRST_TOUCH_REF_KEY = FIRST_TOUCH_REF_KEYS[0];
const pickAttribution = ({
  input,
  keys,
}: {
  input: Record<string, string | null>;
  keys: string[];
}) =>
  input === null || typeof input != "object" || Array.isArray(input)
    ? null
    : sanitizeAttribution(Object.fromEntries(keys.map((key: string) => [key, input[key]])));

const attributionFromSearchParams = ({
  searchParams,
  keys,
}: {
  searchParams: URLSearchParams;
  keys: string[];
}) =>
  pickAttribution({
    input: Object.fromEntries(keys.map((key: string) => [key, searchParams.get(key)])),
    keys,
  });

const readStorage = (storageKey: string) => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

const writeStorage = ({ key, json }: { key: string; json: string }) => {
  try {
    window.localStorage.setItem(key, json);
  } catch {
    return;
  }
};

const readStoredUtm = (storageKey: string) => {
  try {
    return pickAttribution({
      input: JSON.parse(readStorage(storageKey)!),
      keys: UTM_KEYS,
    });
  } catch {
    return null;
  }
};

const clearLegacyUtmKeys = () => {
  try {
    UTM_KEYS.forEach((item) => window.localStorage.removeItem(item));
  } catch {
    return;
  }
};

const readStoredParam = (paramName: string) =>
  pickAttribution({
    input: {
      [paramName]: readStorage(paramName),
    },
    keys: [paramName],
  })?.[paramName];

const map = new Map<any, any>();
function readFirstTouchLanding() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY)!);
    if (!parsed || typeof parsed != "object") return {};
    const date = new Date(parsed.ts);
    const hasValidTimestamp = typeof parsed.ts == "number" && !Number.isNaN(date.getTime());
    return {
      landing_page: toTrackedPath(parsed.landingPath),
      landing_referrer: parsed.referrerHost,
      ...(hasValidTimestamp
        ? {
            landing_at: date.toISOString().slice(0, 10),
          }
        : {}),
    };
  } catch {
    return {};
  }
}

function storeFirstTouchLanding() {
  try {
    if (window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY)) return;
    const referrerHost = readReferrerHost();
    window.localStorage.setItem(
      FIRST_TOUCH_STORAGE_KEY,
      JSON.stringify({
        landingPath: toTrackedPath(window.location.pathname),
        ts: Date.now(),
        ...(referrerHost
          ? {
              referrerHost,
            }
          : {}),
      }),
    );
  } catch {
    return;
  }
}

function storeExternalReferrer() {
  try {
    if (window.document.referrer && window.document.referrer !== window.location.origin + "/") {
      window.localStorage.setItem("referrer", window.document.referrer);
    }
  } catch {
    return;
  }
}

export const getAttributionParams = () => {
  if (!isTrackedOrigin()) return {};
  const uRLSearchParams = new URLSearchParams(window.location.search);
  const storedUtm = readStoredUtm(LAST_UTM_STORAGE_KEY);
  const attribution = pickAttribution({
    input: Object.fromEntries(UTM_KEYS.map((item) => [item, readStorage(item)])),
    keys: UTM_KEYS,
  });
  const newAttribution =
    (attribution && JSON.stringify(attribution) !== JSON.stringify(storedUtm)
      ? attribution
      : storedUtm) ||
    attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: UTM_KEYS,
    });
  const referralCode =
    readStoredParam("ref") ||
    attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: ["ref"],
    })?.ref;
  const storedParam = readStoredParam(FIRST_TOUCH_REF_KEY);
  return (
    sanitizeAttribution({
      ...newAttribution,
      ...(referralCode
        ? {
            ref: referralCode,
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(readStoredUtm(FIRST_UTM_STORAGE_KEY) || {}).map(([key, storedUtmEntry]) => [
          FIRST_TOUCH_PREFIX + key,
          storedUtmEntry,
        ]),
      ),
      ...(storedParam
        ? {
            [FIRST_TOUCH_REF_KEY]: storedParam,
          }
        : {}),
      ...readFirstTouchLanding(),
    }) || {}
  );
};

function saveLastAttribution(attribution: Record<string, any> | ArrayLike<any>) {
  writeStorage({
    key: LAST_UTM_STORAGE_KEY,
    json: JSON.stringify(attribution),
  });
  clearLegacyUtmKeys();
  try {
    Object.entries<any>(attribution).forEach(([key, attributionValue]) =>
      window.localStorage.setItem(key, attributionValue),
    );
  } catch {
    clearLegacyUtmKeys();
  }
  if (!readStorage(FIRST_UTM_STORAGE_KEY)) {
    writeStorage({
      key: FIRST_UTM_STORAGE_KEY,
      json: JSON.stringify(attribution),
    });
  }
}

export const captureAttributionFromUrl = () => {
  let json;
  if (!isTrackedOrigin()) return null;
  const { search } = window.location;
  if (map.has(search)) return map.get(search);
  const uRLSearchParams = new URLSearchParams(search);
  const attribution = attributionFromSearchParams({
    searchParams: uRLSearchParams,
    keys: UTM_KEYS,
  });
  const referralParams = attributionFromSearchParams({
    searchParams: uRLSearchParams,
    keys: ["ref"],
  });
  if (attribution) {
    saveLastAttribution(attribution);
  }
  if (referralParams) {
    json = referralParams.ref;
    writeStorage({
      key: "ref",
      json,
    });
    if (!readStorage(FIRST_TOUCH_REF_KEY)) {
      writeStorage({
        key: FIRST_TOUCH_REF_KEY,
        json,
      });
    }
  }
  storeFirstTouchLanding();
  storeExternalReferrer();
  const sanitizedAttribution = sanitizeAttribution({
    ...attribution,
    ...referralParams,
  });
  map.set(search, sanitizedAttribution);
  return sanitizedAttribution;
};
