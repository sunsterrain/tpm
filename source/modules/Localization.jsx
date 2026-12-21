import { i18n } from "@lingui/core";
import SupportedLocaleCatalog from "./data/SupportedLocaleCatalog.jsx";
import { isDevelopment } from "./state/RuntimeEnvironment.jsx";
import { isOwnAppUrl } from "./state/RuntimeEnvironment.jsx";
import SiteLocaleAndPathUtilities from "./i18n/SiteLocaleAndPathUtilities.jsx";
let LocalizationApi;
let a = {
  dx: "de",
  lb: "de-LU",
};
let resolveLocaleAlias = (e) => a[e] || e || "en";
async function i(a) {
  try {
    console.log("Load locale", a);
    if (SupportedLocaleCatalog.find((e) => e.locale === a)) {
      let r = await ((entries) => ({
        import: (key) => entries[key].module(),
      }))({
        "locale/ar/messages.js": {
          id: () => 643268,
          module: () =>
            import("./locales/ArabicTranslations.jsx").then(
              (m) => m.ArabicTranslationsApi,
            ),
        },
        "locale/de/messages.js": {
          id: () => 102035,
          module: () =>
            import("./locales/GermanFormalTranslations.jsx").then(
              (m) => m.GermanFormalTranslationsApi,
            ),
        },
        "locale/dx/messages.js": {
          id: () => 553940,
          module: () =>
            import("./locales/GermanInformalTranslations.jsx").then(
              (m) => m.GermanInformalTranslationsApi,
            ),
        },
        "locale/el/messages.js": {
          id: () => 881375,
          module: () =>
            import("./locales/GreekTranslations.jsx").then(
              (m) => m.GreekTranslationsApi,
            ),
        },
        "locale/en/messages.js": {
          id: () => 559501,
          module: () => import("./English.jsx").then((m) => m.EnglishApi),
        },
        "locale/es/messages.js": {
          id: () => 796725,
          module: () =>
            import("./locales/SpanishTranslations.jsx").then(
              (m) => m.SpanishTranslationsApi,
            ),
        },
        "locale/fr/messages.js": {
          id: () => 842784,
          module: () =>
            import("./locales/FrenchTranslations.jsx").then(
              (m) => m.FrenchTranslationsApi,
            ),
        },
        "locale/it/messages.js": {
          id: () => 843841,
          module: () =>
            import("./locales/ItalianTranslations.jsx").then(
              (m) => m.ItalianTranslationsApi,
            ),
        },
        "locale/ja/messages.js": {
          id: () => 213917,
          module: () =>
            import("./locales/JapaneseTranslations.jsx").then(
              (m) => m.JapaneseTranslationsApi,
            ),
        },
        "locale/lb/messages.js": {
          id: () => 799933,
          module: () =>
            import("./locales/LuxembourgishTranslations.jsx").then(
              (m) => m.LuxembourgishTranslationsApi,
            ),
        },
        "locale/nl/messages.js": {
          id: () => 219226,
          module: () =>
            import("./locales/DutchTranslations.jsx").then(
              (m) => m.DutchTranslationsApi,
            ),
        },
        "locale/pt/messages.js": {
          id: () => 12737,
          module: () =>
            import("./locales/PortugueseTranslations.jsx").then(
              (m) => m.PortugueseTranslationsApi,
            ),
        },
        "locale/ru/messages.js": {
          id: () => 535063,
          module: () =>
            import("./locales/RussianTranslations.jsx").then(
              (m) => m.RussianTranslationsApi,
            ),
        },
        "locale/uk/messages.js": {
          id: () => 194048,
          module: () =>
            import("./locales/UkrainianTranslations.jsx").then(
              (m) => m.UkrainianTranslationsApi,
            ),
        },
        "locale/vi/messages.js": {
          id: () => 371722,
          module: () =>
            import("./locales/VietnameseTranslations.jsx").then(
              (m) => m.VietnameseTranslationsApi,
            ),
        },
        "locale/zh-CN/messages.js": {
          id: () => 294651,
          module: () =>
            import("./locales/SimplifiedChineseTranslations.jsx").then(
              (m) => m.SimplifiedChineseTranslationsApi,
            ),
        },
      }).import(`locale/${a}/messages.js`);
      i18n.load(a, r.messages);
      i18n.activate(a, resolveLocaleAlias(a));
      return true;
    }
    console.error("Locale not found", a);
  } catch (error) {
    console.error("Failed to load locale", a, error);
  }
}
LocalizationApi = {
  f: i,
};
let d = ["utm_source", "utm_medium", "utm_campaign"];
let c = "first_";
let u = (e) => e.map((e) => c + e);
let m = u(d);
let f = u(["ref"]);
let p = "tm_first_touch";
let h = /^[A-Za-z0-9_.~+ -]{1,100}$/;
let g = ["/", "/pricing", "/mobile", "/chatgptbot", "/docs", "/refund"];
let y = [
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
let x = {
  ...Object.fromEntries([...d, "ref", ...m, ...f].map((e) => [e, h])),
  landing_page: /^\/[A-Za-z0-9_.~+%:@\/-]{0,199}$/,
  landing_referrer: /^[A-Za-z0-9.-]{1,100}$/,
  landing_at: /^\d{4}-\d{2}-\d{2}$/,
};
let b = (e) => {
  if (!(null !== e && "object" == typeof e && !Array.isArray(e))) return null;
  let t = {};
  for (let [r, a] of Object.entries(x)) {
    let s = e[r];
    if ("string" != typeof s) continue;
    let i = s.trim();
    a.test(i) && (t[r] = i);
  }
  return Object.keys(t).length > 0 ? t : null;
};
let w = (e) => {
  if ("string" != typeof e || !e.startsWith("/")) return;
  let t = e.split(/[?#]/)[0].replace(/(.)\/+$/, "$1"),
    r = (0, SiteLocaleAndPathUtilities.removeSiteLocaleFromPath)(t);
  if (
    g.includes(t) ||
    (0, SiteLocaleAndPathUtilities.isLocalizedMarketingPath)(r)
  )
    return t;
  let a = y.find(({ pattern }) => pattern.test(t));
  return a?.template || "/:other";
};
let v = () => isOwnAppUrl(window.location.origin) || isDevelopment();
let j = "tm_last_utm";
let k = "tm_first_utm";
let N = f[0];
let _ = ({ input, keys }) =>
  null === input || "object" != typeof input || Array.isArray(input)
    ? null
    : b(Object.fromEntries(keys.map((t) => [t, input[t]])));
let E = ({ searchParams, keys }) =>
  _({
    input: Object.fromEntries(keys.map((t) => [t, searchParams.get(t)])),
    keys,
  });
let A = (e) => {
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
};
let S = ({ key: key2, value }) => {
  try {
    window.localStorage.setItem(key2, value);
  } catch {
    return;
  }
};
let C = (e) => {
  try {
    return _({
      input: JSON.parse(A(e)),
      keys: d,
    });
  } catch {
    return null;
  }
};
let O = () => {
  try {
    d.forEach((e) => window.localStorage.removeItem(e));
  } catch {
    return;
  }
};
let I = (e) =>
  _({
    input: {
      [e]: A(e),
    },
    keys: [e],
  })?.[e];
let T = new Map();
const getAttributionParams = () => {
  let e, t;
  if (!v()) return {};
  let uRLSearchParams = new URLSearchParams(window.location.search),
    a =
      ((e = C(j)),
      ((t = _({
        input: Object.fromEntries(d.map((e) => [e, A(e)])),
        keys: d,
      })) && JSON.stringify(t) !== JSON.stringify(e)
        ? t
        : e) ||
        E({
          searchParams: uRLSearchParams,
          keys: d,
        })),
    s =
      I("ref") ||
      E({
        searchParams: uRLSearchParams,
        keys: ["ref"],
      })?.ref,
    i = I(N);
  return (
    b({
      ...a,
      ...(s
        ? {
            ref: s,
          }
        : {}),
      ...Object.fromEntries(
        Object.entries(C(k) || {}).map(([e, t]) => [c + e, t]),
      ),
      ...(i
        ? {
            [N]: i,
          }
        : {}),
      ...(() => {
        try {
          let e = JSON.parse(window.localStorage.getItem(p));
          if (!e || "object" != typeof e) return {};
          let date = new Date(e.ts),
            r = "number" == typeof e.ts && !Number.isNaN(date.getTime());
          return {
            landing_page: w(e.landingPath),
            landing_referrer: e.referrerHost,
            ...(r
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
  var e;
  if (!v()) return null;
  let { search } = window.location;
  if (T.has(search)) return T.get(search);
  let uRLSearchParams = new URLSearchParams(search),
    a = E({
      searchParams: uRLSearchParams,
      keys: d,
    }),
    s = E({
      searchParams: uRLSearchParams,
      keys: ["ref"],
    });
  a &&
    ((e) => {
      S({
        key: j,
        value: JSON.stringify(e),
      });
      O();
      try {
        Object.entries(e).forEach(([e, t]) =>
          window.localStorage.setItem(e, t),
        );
      } catch {
        O();
      }
      A(k) ||
        S({
          key: k,
          value: JSON.stringify(e),
        });
    })(a);
  if (s) {
    S({
      key: "ref",
      value: (e = s.ref),
    });
    A(N) ||
      S({
        key: N,
        value: e,
      });
  }
  (() => {
    try {
      if (window.localStorage.getItem(p)) return;
      let e = (() => {
        try {
          let e = window.document.referrer
            ? new URL(window.document.referrer).hostname
            : "";
          return e && e !== window.location.hostname ? e : null;
        } catch {
          return null;
        }
      })();
      window.localStorage.setItem(
        p,
        JSON.stringify({
          landingPath: w(window.location.pathname),
          ts: Date.now(),
          ...(e
            ? {
                referrerHost: e,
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
  let i = b({
    ...a,
    ...s,
  });
  T.set(search, i);
  return i;
};
export { LocalizationApi };
export { resolveLocaleAlias };
export { captureAttributionFromUrl, getAttributionParams };
