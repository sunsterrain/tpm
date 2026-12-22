import { i18n } from "@lingui/core";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import { isDevelopment } from "./state/RuntimeEnvironment.jsx";
import { isOwnAppUrl } from "./state/RuntimeEnvironment.jsx";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
let LocalizationApi;
let options = {
  dx: "de",
  lb: "de-LU",
};
let resolveLocaleAlias = (value) => options[value] || value || "en";
async function helper(value) {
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
LocalizationApi = {
  f: helper,
};
let items = ["utm_source", "utm_medium", "utm_campaign"];
let text = "first_";
let callback = (items2) => items2.map((item) => text + item);
let items3 = callback(items);
let items4 = callback(["ref"]);
let text2 = "tm_first_touch";
let value3 = /^[A-Za-z0-9_.~+ -]{1,100}$/;
let items5 = ["/", "/pricing", "/mobile", "/chatgptbot", "/docs", "/refund"];
let items6 = [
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
let record = {
  ...Object.fromEntries(
    [...items, "ref", ...items3, ...items4].map((item) => [item, value3]),
  ),
  landing_page: /^\/[A-Za-z0-9_.~+%:@\/-]{0,199}$/,
  landing_referrer: /^[A-Za-z0-9.-]{1,100}$/,
  landing_at: /^\d{4}-\d{2}-\d{2}$/,
};
let callback2 = (object) => {
  if (!(object !== null && typeof object == "object" && !Array.isArray(object)))
    return null;
  let record2 = {};
  for (let [value, value2] of Object.entries(record)) {
    let text3 = object[value];
    if (typeof text3 != "string") continue;
    let trimmed = text3.trim();
    value2.test(trimmed) && (record2[value] = trimmed);
  }
  return Object.keys(record2).length > 0 ? record2 : null;
};
let callback3 = (text3) => {
  if (typeof text3 != "string" || !text3.startsWith("/")) return;
  let replaced = text3.split(/[?#]/)[0].replace(/(.)\/+$/, "$1"),
    value = (0, SiteLocaleAndPathUtilities.removeSiteLocaleFromPath)(replaced);
  if (
    items5.includes(replaced) ||
    (0, SiteLocaleAndPathUtilities.isLocalizedMarketingPath)(value)
  )
    return replaced;
  let found = items6.find(({ pattern }) => pattern.test(replaced));
  return found?.template || "/:other";
};
let callback4 = () => isOwnAppUrl(window.location.origin) || isDevelopment();
let text4 = "tm_last_utm";
let text5 = "tm_first_utm";
let items4Entry = items4[0];
let _ = ({ input, keys }) =>
  input === null || typeof input != "object" || Array.isArray(input)
    ? null
    : callback2(Object.fromEntries(keys.map((key) => [key, input[key]])));
let callback5 = ({ searchParams, keys }) =>
  _({
    input: Object.fromEntries(keys.map((key) => [key, searchParams.get(key)])),
    keys,
  });
let callback6 = (value) => {
  try {
    return window.localStorage.getItem(value);
  } catch {
    return null;
  }
};
let callback7 = ({ key: key2, value }) => {
  try {
    window.localStorage.setItem(key2, value);
  } catch {
    return;
  }
};
let callback8 = (value) => {
  try {
    return _({
      input: JSON.parse(callback6(value)),
      keys: items,
    });
  } catch {
    return null;
  }
};
let callback9 = () => {
  try {
    items.forEach((item) => window.localStorage.removeItem(item));
  } catch {
    return;
  }
};
let callback10 = (value) =>
  _({
    input: {
      [value]: callback6(value),
    },
    keys: [value],
  })?.[value];
let map = new Map();
const getAttributionParams = () => {
  let value, value2;
  if (!callback4()) return {};
  let uRLSearchParams = new URLSearchParams(window.location.search),
    value4 =
      ((value = callback8(text4)),
      ((value2 = _({
        input: Object.fromEntries(items.map((item) => [item, callback6(item)])),
        keys: items,
      })) && JSON.stringify(value2) !== JSON.stringify(value)
        ? value2
        : value) ||
        callback5({
          searchParams: uRLSearchParams,
          keys: items,
        })),
    callback10Result =
      callback10("ref") ||
      callback5({
        searchParams: uRLSearchParams,
        keys: ["ref"],
      })?.ref,
    callback10Result2 = callback10(items4Entry);
  return (
    callback2({
      ...value4,
      ...(callback10Result
        ? {
            ref: callback10Result,
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(callback8(text5) || {}).map(([value5, value6]) => [
          text + value5,
          value6,
        ]),
      ),
      ...(callback10Result2
        ? {
            [items4Entry]: callback10Result2,
          }
        : {}),
      ...(() => {
        try {
          let parsed = JSON.parse(window.localStorage.getItem(text2));
          if (!parsed || typeof parsed != "object") return {};
          let date = new Date(parsed.ts),
            matches =
              typeof parsed.ts == "number" && !Number.isNaN(date.getTime());
          return {
            landing_page: callback3(parsed.landingPath),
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
  if (!callback4()) return null;
  let { search } = window.location;
  if (map.has(search)) return map.get(search);
  let uRLSearchParams = new URLSearchParams(search),
    callback5Result = callback5({
      searchParams: uRLSearchParams,
      keys: items,
    }),
    callback5Result2 = callback5({
      searchParams: uRLSearchParams,
      keys: ["ref"],
    });
  callback5Result &&
    ((value) => {
      callback7({
        key: text4,
        value: JSON.stringify(value),
      });
      callback9();
      try {
        Object.entries(value).forEach(([value2, value4]) =>
          window.localStorage.setItem(value2, value4),
        );
      } catch {
        callback9();
      }
      callback6(text5) ||
        callback7({
          key: text5,
          value: JSON.stringify(value),
        });
    })(callback5Result);
  if (callback5Result2) {
    callback7({
      key: "ref",
      value: (ref = callback5Result2.ref),
    });
    callback6(items4Entry) ||
      callback7({
        key: items4Entry,
        value: ref,
      });
  }
  (() => {
    try {
      if (window.localStorage.getItem(text2)) return;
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
        text2,
        JSON.stringify({
          landingPath: callback3(window.location.pathname),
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
  let callback2Result = callback2({
    ...callback5Result,
    ...callback5Result2,
  });
  map.set(search, callback2Result);
  return callback2Result;
};
export { LocalizationApi };
export { resolveLocaleAlias };
export { captureAttributionFromUrl, getAttributionParams };
