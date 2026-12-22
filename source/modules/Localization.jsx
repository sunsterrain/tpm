import { i18n } from "@lingui/core";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import { isDevelopment, isOwnAppUrl } from "./state/RuntimeEnvironment.jsx";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
let options = {
  dx: "de",
  lb: "de-LU",
};
let resolveLocaleAlias = (value) => options[value] || value || "en";
async function loadLocale(value) {
  try {
    console.log("Load locale", value);
    if (SupportedLocaleCatalog.find((item) => item.locale === value)) {
      let value2 = await ((entries) => ({
        import: (key) => entries[key].module(),
      }))({
        "locale/ar/messages.js": {
          id: () => 643268,
          module: () =>
            import("./locales/ArabicTranslations.jsx").then(
              (result) => result.ArabicTranslationsApi,
            ),
        },
        "locale/de/messages.js": {
          id: () => 102035,
          module: () =>
            import("./locales/GermanFormalTranslations.jsx").then(
              (result) => result.GermanFormalTranslationsApi,
            ),
        },
        "locale/dx/messages.js": {
          id: () => 553940,
          module: () =>
            import("./locales/GermanInformalTranslations.jsx").then(
              (result) => result.GermanInformalTranslationsApi,
            ),
        },
        "locale/el/messages.js": {
          id: () => 881375,
          module: () =>
            import("./locales/GreekTranslations.jsx").then(
              (result) => result.GreekTranslationsApi,
            ),
        },
        "locale/en/messages.js": {
          id: () => 559501,
          module: () =>
            import("./English.jsx").then((result) => result.EnglishApi),
        },
        "locale/es/messages.js": {
          id: () => 796725,
          module: () =>
            import("./locales/SpanishTranslations.jsx").then(
              (result) => result.SpanishTranslationsApi,
            ),
        },
        "locale/fr/messages.js": {
          id: () => 842784,
          module: () =>
            import("./locales/FrenchTranslations.jsx").then(
              (result) => result.FrenchTranslationsApi,
            ),
        },
        "locale/it/messages.js": {
          id: () => 843841,
          module: () =>
            import("./locales/ItalianTranslations.jsx").then(
              (result) => result.ItalianTranslationsApi,
            ),
        },
        "locale/ja/messages.js": {
          id: () => 213917,
          module: () =>
            import("./locales/JapaneseTranslations.jsx").then(
              (result) => result.JapaneseTranslationsApi,
            ),
        },
        "locale/lb/messages.js": {
          id: () => 799933,
          module: () =>
            import("./locales/LuxembourgishTranslations.jsx").then(
              (result) => result.LuxembourgishTranslationsApi,
            ),
        },
        "locale/nl/messages.js": {
          id: () => 219226,
          module: () =>
            import("./locales/DutchTranslations.jsx").then(
              (result) => result.DutchTranslationsApi,
            ),
        },
        "locale/pt/messages.js": {
          id: () => 12737,
          module: () =>
            import("./locales/PortugueseTranslations.jsx").then(
              (result) => result.PortugueseTranslationsApi,
            ),
        },
        "locale/ru/messages.js": {
          id: () => 535063,
          module: () =>
            import("./locales/RussianTranslations.jsx").then(
              (result) => result.RussianTranslationsApi,
            ),
        },
        "locale/uk/messages.js": {
          id: () => 194048,
          module: () =>
            import("./locales/UkrainianTranslations.jsx").then(
              (result) => result.UkrainianTranslationsApi,
            ),
        },
        "locale/vi/messages.js": {
          id: () => 371722,
          module: () =>
            import("./locales/VietnameseTranslations.jsx").then(
              (result) => result.VietnameseTranslationsApi,
            ),
        },
        "locale/zh-CN/messages.js": {
          id: () => 294651,
          module: () =>
            import("./locales/SimplifiedChineseTranslations.jsx").then(
              (result) => result.SimplifiedChineseTranslationsApi,
            ),
        },
      }).import(`locale/${value}/messages.js`);
      i18n.load(value, value2.messages);
      i18n.activate(value, resolveLocaleAlias(value));
      return true;
    }
    console.error("Locale not found", value);
  } catch (error) {
    console.error("Failed to load locale", value, error);
  }
}
let UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
let FIRST_TOUCH_PREFIX = "first_";
let withFirstTouchPrefix = (items2) =>
  items2.map((item) => FIRST_TOUCH_PREFIX + item);
let FIRST_TOUCH_UTM_KEYS = withFirstTouchPrefix(UTM_KEYS);
let FIRST_TOUCH_REF_KEYS = withFirstTouchPrefix(["ref"]);
let FIRST_TOUCH_STORAGE_KEY = "tm_first_touch";
let ATTRIBUTION_VALUE_PATTERN = /^[A-Za-z0-9_.~+ -]{1,100}$/;
let TRACKED_PATHS = [
  "/",
  "/pricing",
  "/mobile",
  "/chatgptbot",
  "/docs",
  "/refund",
];
let PATH_TEMPLATES = [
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
let ATTRIBUTION_PATTERNS = {
  ...Object.fromEntries(
    [...UTM_KEYS, "ref", ...FIRST_TOUCH_UTM_KEYS, ...FIRST_TOUCH_REF_KEYS].map(
      (item) => [item, ATTRIBUTION_VALUE_PATTERN],
    ),
  ),
  landing_page: /^\/[A-Za-z0-9_.~+%:@\/-]{0,199}$/,
  landing_referrer: /^[A-Za-z0-9.-]{1,100}$/,
  landing_at: /^\d{4}-\d{2}-\d{2}$/,
};
let sanitizeAttribution = (object) => {
  if (!(object !== null && typeof object == "object" && !Array.isArray(object)))
    return null;
  let record2 = {};
  for (let [value, value2] of Object.entries(ATTRIBUTION_PATTERNS)) {
    let text3 = object[value];
    if (typeof text3 != "string") continue;
    let trimmed = text3.trim();
    value2.test(trimmed) && (record2[value] = trimmed);
  }
  return Object.keys(record2).length > 0 ? record2 : null;
};
let toTrackedPath = (text3) => {
  if (typeof text3 != "string" || !text3.startsWith("/")) return;
  let replaced = text3.split(/[?#]/)[0].replace(/(.)\/+$/, "$1"),
    value = SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(replaced);
  if (
    TRACKED_PATHS.includes(replaced) ||
    SiteLocaleAndPathUtilities.isLocalizedMarketingPath(value)
  )
    return replaced;
  let found = PATH_TEMPLATES.find(({ pattern }) => pattern.test(replaced));
  return found?.template || "/:other";
};
let isTrackedOrigin = () =>
  isOwnAppUrl(window.location.origin) || isDevelopment();
let LAST_UTM_STORAGE_KEY = "tm_last_utm";
let FIRST_UTM_STORAGE_KEY = "tm_first_utm";
let FIRST_TOUCH_REF_KEY = FIRST_TOUCH_REF_KEYS[0];
let pickAttribution = ({ input, keys }) =>
  input === null || typeof input != "object" || Array.isArray(input)
    ? null
    : sanitizeAttribution(
        Object.fromEntries(keys.map((key) => [key, input[key]])),
      );
let attributionFromSearchParams = ({ searchParams, keys }) =>
  pickAttribution({
    input: Object.fromEntries(keys.map((key) => [key, searchParams.get(key)])),
    keys,
  });
let readStorage = (value) => {
  try {
    return window.localStorage.getItem(value);
  } catch {
    return null;
  }
};
let writeStorage = ({ key: key2, value }) => {
  try {
    window.localStorage.setItem(key2, value);
  } catch {
    return;
  }
};
let readStoredUtm = (value) => {
  try {
    return pickAttribution({
      input: JSON.parse(readStorage(value)),
      keys: UTM_KEYS,
    });
  } catch {
    return null;
  }
};
let clearLegacyUtmKeys = () => {
  try {
    UTM_KEYS.forEach((item) => window.localStorage.removeItem(item));
  } catch {
    return;
  }
};
let readStoredParam = (value) =>
  pickAttribution({
    input: {
      [value]: readStorage(value),
    },
    keys: [value],
  })?.[value];
let map = new Map();
const getAttributionParams = () => {
  let value, value2;
  if (!isTrackedOrigin()) return {};
  let uRLSearchParams = new URLSearchParams(window.location.search),
    value4 =
      ((value = readStoredUtm(LAST_UTM_STORAGE_KEY)),
      ((value2 = pickAttribution({
        input: Object.fromEntries(
          UTM_KEYS.map((item) => [item, readStorage(item)]),
        ),
        keys: UTM_KEYS,
      })) && JSON.stringify(value2) !== JSON.stringify(value)
        ? value2
        : value) ||
        attributionFromSearchParams({
          searchParams: uRLSearchParams,
          keys: UTM_KEYS,
        })),
    callback10Result =
      readStoredParam("ref") ||
      attributionFromSearchParams({
        searchParams: uRLSearchParams,
        keys: ["ref"],
      })?.ref,
    callback10Result2 = readStoredParam(FIRST_TOUCH_REF_KEY);
  return (
    sanitizeAttribution({
      ...value4,
      ...(callback10Result
        ? {
            ref: callback10Result,
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(readStoredUtm(FIRST_UTM_STORAGE_KEY) || {}).map(
          ([value5, value6]) => [FIRST_TOUCH_PREFIX + value5, value6],
        ),
      ),
      ...(callback10Result2
        ? {
            [FIRST_TOUCH_REF_KEY]: callback10Result2,
          }
        : {}),
      ...(() => {
        try {
          let parsed = JSON.parse(
            window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY),
          );
          if (!parsed || typeof parsed != "object") return {};
          let date = new Date(parsed.ts),
            matches =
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
const captureAttributionFromUrl = () => {
  var ref;
  if (!isTrackedOrigin()) return null;
  let { search } = window.location;
  if (map.has(search)) return map.get(search);
  let uRLSearchParams = new URLSearchParams(search),
    callback5Result = attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: UTM_KEYS,
    }),
    callback5Result2 = attributionFromSearchParams({
      searchParams: uRLSearchParams,
      keys: ["ref"],
    });
  callback5Result &&
    ((value) => {
      writeStorage({
        key: LAST_UTM_STORAGE_KEY,
        value: JSON.stringify(value),
      });
      clearLegacyUtmKeys();
      try {
        Object.entries(value).forEach(([value2, value4]) =>
          window.localStorage.setItem(value2, value4),
        );
      } catch {
        clearLegacyUtmKeys();
      }
      readStorage(FIRST_UTM_STORAGE_KEY) ||
        writeStorage({
          key: FIRST_UTM_STORAGE_KEY,
          value: JSON.stringify(value),
        });
    })(callback5Result);
  if (callback5Result2) {
    writeStorage({
      key: "ref",
      value: (ref = callback5Result2.ref),
    });
    readStorage(FIRST_TOUCH_REF_KEY) ||
      writeStorage({
        key: FIRST_TOUCH_REF_KEY,
        value: ref,
      });
  }
  (() => {
    try {
      if (window.localStorage.getItem(FIRST_TOUCH_STORAGE_KEY)) return;
      let value = (() => {
        try {
          let hostname = window.document.referrer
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
          ...(value
            ? {
                referrerHost: value,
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
      window.document.referrer &&
        window.document.referrer !== window.location.origin + "/" &&
        window.localStorage.setItem("referrer", window.document.referrer);
    } catch {
      return;
    }
  })();
  let callback2Result = sanitizeAttribution({
    ...callback5Result,
    ...callback5Result2,
  });
  map.set(search, callback2Result);
  return callback2Result;
};
export { resolveLocaleAlias };
export { captureAttributionFromUrl, getAttributionParams };
export { loadLocale };
