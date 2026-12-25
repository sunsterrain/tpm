import { i18n } from "@lingui/core";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import { isDevelopment, isOwnAppUrl } from "./state/RuntimeEnvironment.jsx";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
const options = {
  dx: "de",
  lb: "de-LU",
};
const resolveLocaleAlias = (locale) => options[locale] || locale || "en";
function createCatalogLoader(entries) {
  return {
    import: (key) => entries[key].module(),
  };
}

async function loadLocale(locale) {
  try {
    console.log("Load locale", locale);
    if (SupportedLocaleCatalog.find((item) => item.locale === locale)) {
      const catalog = await createCatalogLoader({
        "locale/ar/messages.js": {
          id: () => 643268,
          module: () =>
            import("./locales/ArabicTranslations.jsx").then(
              (module) => module.ArabicTranslationsApi,
            ),
        },
        "locale/de/messages.js": {
          id: () => 102035,
          module: () =>
            import("./locales/GermanFormalTranslations.jsx").then(
              (module) => module.GermanFormalTranslationsApi,
            ),
        },
        "locale/dx/messages.js": {
          id: () => 553940,
          module: () =>
            import("./locales/GermanInformalTranslations.jsx").then(
              (module) => module.GermanInformalTranslationsApi,
            ),
        },
        "locale/el/messages.js": {
          id: () => 881375,
          module: () =>
            import("./locales/GreekTranslations.jsx").then(
              (module) => module.GreekTranslationsApi,
            ),
        },
        "locale/en/messages.js": {
          id: () => 559501,
          module: () =>
            import("./English.jsx").then((module) => module.EnglishApi),
        },
        "locale/es/messages.js": {
          id: () => 796725,
          module: () =>
            import("./locales/SpanishTranslations.jsx").then(
              (module) => module.SpanishTranslationsApi,
            ),
        },
        "locale/fr/messages.js": {
          id: () => 842784,
          module: () =>
            import("./locales/FrenchTranslations.jsx").then(
              (module) => module.FrenchTranslationsApi,
            ),
        },
        "locale/it/messages.js": {
          id: () => 843841,
          module: () =>
            import("./locales/ItalianTranslations.jsx").then(
              (module) => module.ItalianTranslationsApi,
            ),
        },
        "locale/ja/messages.js": {
          id: () => 213917,
          module: () =>
            import("./locales/JapaneseTranslations.jsx").then(
              (module) => module.JapaneseTranslationsApi,
            ),
        },
        "locale/lb/messages.js": {
          id: () => 799933,
          module: () =>
            import("./locales/LuxembourgishTranslations.jsx").then(
              (module) => module.LuxembourgishTranslationsApi,
            ),
        },
        "locale/nl/messages.js": {
          id: () => 219226,
          module: () =>
            import("./locales/DutchTranslations.jsx").then(
              (module) => module.DutchTranslationsApi,
            ),
        },
        "locale/pt/messages.js": {
          id: () => 12737,
          module: () =>
            import("./locales/PortugueseTranslations.jsx").then(
              (module) => module.PortugueseTranslationsApi,
            ),
        },
        "locale/ru/messages.js": {
          id: () => 535063,
          module: () =>
            import("./locales/RussianTranslations.jsx").then(
              (module) => module.RussianTranslationsApi,
            ),
        },
        "locale/uk/messages.js": {
          id: () => 194048,
          module: () =>
            import("./locales/UkrainianTranslations.jsx").then(
              (module) => module.UkrainianTranslationsApi,
            ),
        },
        "locale/vi/messages.js": {
          id: () => 371722,
          module: () =>
            import("./locales/VietnameseTranslations.jsx").then(
              (module) => module.VietnameseTranslationsApi,
            ),
        },
        "locale/zh-CN/messages.js": {
          id: () => 294651,
          module: () =>
            import("./locales/SimplifiedChineseTranslations.jsx").then(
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
const withFirstTouchPrefix = (keys) =>
  keys.map((item) => FIRST_TOUCH_PREFIX + item);
const FIRST_TOUCH_UTM_KEYS = withFirstTouchPrefix(UTM_KEYS);
const FIRST_TOUCH_REF_KEYS = withFirstTouchPrefix(["ref"]);
const FIRST_TOUCH_STORAGE_KEY = "tm_first_touch";
const ATTRIBUTION_VALUE_PATTERN = /^[A-Za-z0-9_.~+ -]{1,100}$/;
const TRACKED_PATHS = [
  "/",
  "/pricing",
  "/mobile",
  "/chatgptbot",
  "/docs",
  "/refund",
];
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
    [...UTM_KEYS, "ref", ...FIRST_TOUCH_UTM_KEYS, ...FIRST_TOUCH_REF_KEYS].map(
      (item) => [item, ATTRIBUTION_VALUE_PATTERN],
    ),
  ),
  landing_page: /^\/[A-Za-z0-9_.~+%:@\/-]{0,199}$/,
  landing_referrer: /^[A-Za-z0-9.-]{1,100}$/,
  landing_at: /^\d{4}-\d{2}-\d{2}$/,
};
const sanitizeAttribution = (input) => {
  if (!(input !== null && typeof input == "object" && !Array.isArray(input)))
    return null;
  const cleanAttribution = {};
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
const toTrackedPath = (landingPath) => {
  if (typeof landingPath != "string" || !landingPath.startsWith("/")) return;
  const replaced = landingPath.split(/[?#]/)[0].replace(/(.)\/+$/, "$1");
  const pathWithoutLocale =
    SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(replaced);
  if (
    TRACKED_PATHS.includes(replaced) ||
    SiteLocaleAndPathUtilities.isLocalizedMarketingPath(pathWithoutLocale)
  )
    return replaced;
  const found = PATH_TEMPLATES.find(({ pattern }) => pattern.test(replaced));
  return found?.template || "/:other";
};
const isTrackedOrigin = () =>
  isOwnAppUrl(window.location.origin) || isDevelopment();
const LAST_UTM_STORAGE_KEY = "tm_last_utm";
const FIRST_UTM_STORAGE_KEY = "tm_first_utm";
const FIRST_TOUCH_REF_KEY = FIRST_TOUCH_REF_KEYS[0];
const pickAttribution = ({ input, keys }) =>
  input === null || typeof input != "object" || Array.isArray(input)
    ? null
    : sanitizeAttribution(
        Object.fromEntries(keys.map((key) => [key, input[key]])),
      );
const attributionFromSearchParams = ({ searchParams, keys }) =>
  pickAttribution({
    input: Object.fromEntries(keys.map((key) => [key, searchParams.get(key)])),
    keys,
  });
const readStorage = (storageKey) => {
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};
const writeStorage = ({ key, json }) => {
  try {
    window.localStorage.setItem(key, json);
  } catch {
    return;
  }
};
const readStoredUtm = (storageKey) => {
  try {
    return pickAttribution({
      input: JSON.parse(readStorage(storageKey)),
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
const readStoredParam = (paramName) =>
  pickAttribution({
    input: {
      [paramName]: readStorage(paramName),
    },
    keys: [paramName],
  })?.[paramName];
const map = new Map();
const getAttributionParams = () => {
  if (!isTrackedOrigin()) return {};
  const uRLSearchParams = new URLSearchParams(window.location.search);
  const storedUtm = readStoredUtm(LAST_UTM_STORAGE_KEY);
  const attribution = pickAttribution({
    input: Object.fromEntries(
      UTM_KEYS.map((item) => [item, readStorage(item)]),
    ),
    keys: UTM_KEYS,
  });
  const attribution2 =
    (attribution && JSON.stringify(attribution) !== JSON.stringify(storedUtm)
      ? attribution
      : storedUtm) ||
    attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: UTM_KEYS,
    });
  const callback10Result =
    readStoredParam("ref") ||
    attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: ["ref"],
    })?.ref;
  const storedParam = readStoredParam(FIRST_TOUCH_REF_KEY);
  return (
    sanitizeAttribution({
      ...attribution2,
      ...(callback10Result
        ? {
            ref: callback10Result,
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(readStoredUtm(FIRST_UTM_STORAGE_KEY) || {}).map(
          ([key, storedUtmEntry]) => [FIRST_TOUCH_PREFIX + key, storedUtmEntry],
        ),
      ),
      ...(storedParam
        ? {
            [FIRST_TOUCH_REF_KEY]: storedParam,
          }
        : {}),
      ...(() => {
        try {
          const parsed = JSON.parse(
            window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY),
          );
          if (!parsed || typeof parsed != "object") return {};
          const date = new Date(parsed.ts);
          const matches =
            typeof parsed.ts == "number" && !Number.isNaN(date.getTime());
          return {
            landing_page: toTrackedPath(parsed.landingPath),
            landing_referrer: parsed.referrerHost,
            ...(matches
              ? {
                  landing_at: date.toISOString().slice(0, 10),
                }
              : {}),
          };
        } catch {
          return {};
        }
      })(),
    }) || {}
  );
};
function saveLastAttribution(attribution) {
  writeStorage({
    key: LAST_UTM_STORAGE_KEY,
    json: JSON.stringify(attribution),
  });
  clearLegacyUtmKeys();
  try {
    Object.entries(attribution).forEach(([key, attributionValue]) =>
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

const captureAttributionFromUrl = () => {
  let json;
  if (!isTrackedOrigin()) return null;
  const { search } = window.location;
  if (map.has(search)) return map.get(search);
  const uRLSearchParams = new URLSearchParams(search);
  const attributionFromSearchParamsResult = attributionFromSearchParams({
    searchParams: uRLSearchParams,
    keys: UTM_KEYS,
  });
  const callback5Result = attributionFromSearchParams({
    searchParams: uRLSearchParams,
    keys: ["ref"],
  });
  if (attributionFromSearchParamsResult) {
    saveLastAttribution(attributionFromSearchParamsResult);
  }
  if (callback5Result) {
    json = callback5Result.ref;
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
  (() => {
    try {
      if (window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY)) return;
      const referrerHost = (() => {
        try {
          const hostname = window.document.referrer
            ? new URL(window.document.referrer).hostname
            : "";
          return hostname && hostname !== window.location.hostname
            ? hostname
            : null;
        } catch {
          return null;
        }
      })();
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
  })();
  (() => {
    try {
      if (
        window.document.referrer &&
        window.document.referrer !== window.location.origin + "/"
      ) {
        window.localStorage.setItem("referrer", window.document.referrer);
      }
    } catch {
      return;
    }
  })();
  const sanitizedAttribution = sanitizeAttribution({
    ...attributionFromSearchParamsResult,
    ...callback5Result,
  });
  map.set(search, sanitizedAttribution);
  return sanitizedAttribution;
};
export { resolveLocaleAlias };
export { captureAttributionFromUrl, getAttributionParams };
export { loadLocale };
