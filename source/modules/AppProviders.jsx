import * as ReactJsxRuntime from "react/jsx-runtime";
import * as StyledJsxStyle from "styled-jsx/style";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as SuperjsonImport from "superjson";
import { LocalizationApi as LocalizationApiImport } from "./Localization.jsx";
import * as NextDynamic from "next/dynamic";
import English from "./English.jsx";
import { f as Localization_f } from "./Localization.jsx";
import { RightToLeftLayoutUtilities_O } from "./i18n/RightToLeftLayoutUtilities.jsx";
import { DirectionProviderApi as DirectionProviderApiImport } from "./i18n/DirectionProvider.jsx";
import { TextDirectionHook_f } from "./i18n/TextDirectionHook.jsx";
import { fi as ChatUtilities_fi } from "./ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import * as ea from "react";
import "@sentry/browser";
import "./Storage.jsx";
import { StorageDebug_f } from "./StorageDebug.jsx";
import { MarketingRouteCatalog_Q } from "./i18n/MarketingRouteCatalog.jsx";
import { McpConnectorProvider_U } from "./plugins/McpConnectorProvider.jsx";
import { PopupStackContext_U } from "./state/PopupStackContext.jsx";
import { Session_U } from "./Session.jsx";
import { HostedUserProvider_U } from "./account/HostedUserProvider.jsx";
import { LocaleCookie_D } from "./LocaleCookie.jsx";
import { Localization_p } from "./Localization.jsx";
import * as Font from "./Font.js";
import * as NextRouter from "next/router";
import { Toaster } from "react-hot-toast";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ServerHostConfigContext_U } from "./state/ServerHostConfigContext.jsx";
import { SiteLocationContext_U } from "./state/SiteLocationContext.jsx";
let AppProvidersApi;
JsCookieImport;
const R = SuperjsonImport.default;
var LocalizationApi = LocalizationApiImport;
let G = new Map([["en", English.messages]]);
let V = () => null;
let q = e => t => ((({
  locale,
  messages
}) => {
  G.set(locale, messages);
})({
  locale: e,
  messages: t.messages
}), V);
import { createLocaleLoaders } from "./AppProvidersParts/localeLoaders.jsx";
let localeLoaders = createLocaleLoaders();
function H({
  locale
}) {
  let _Viewr = Object.hasOwn(localeLoaders, locale) ? localeLoaders[locale] : null;
  return _Viewr ? <_Viewr /> : null;
}
var DirectionProviderApi = DirectionProviderApiImport;
var DirectionProviderApi = DirectionProviderApi;
function AppProvidersView({
  children
}) {
  let {
    direction
  } = TextDirectionHook_f();
  return <DirectionProviderApi.Provider dir={direction}>{children}</DirectionProviderApi.Provider>;
}
import "./AppProvidersParts/AppCrashReloadButtonView.jsx";
let el = e => {
  if (!e) return false;
  let t = e.message || "";
  return "QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name || 22 === e.code || 1014 === e.code || /quota|exceeded the quota|exceed(ed)?.*storage/i.test(t);
};
import { createStorageErrorNotice } from "./AppProvidersParts/StorageErrorNotice.jsx";
const StorageErrorNotice = createStorageErrorNotice();
let ex = {
  className: Font.default.className,
  style: {
    fontFamily: "'Inter', 'Inter Fallback'",
    fontStyle: "normal"
  }
};
null != Font.default.variable && (ex.variable = Font.default.variable);
var ChatStorageSection2 = ChatStorageSection2Import;
ChatUtilities_fi();
let LazyStaleVersionReloadDialog = (0, NextDynamic.default)(() => import("./state/StaleVersionReloadDialog.jsx").then(m => m.StaleVersionReloadDialogApi), {
  loadableGenerated: {
    modules: [53534]
  },
  ssr: false
});
let LazySaleBanner = (0, NextDynamic.default)(() => import("./marketing/SaleBanner.jsx").then(m => m.SaleBannerApi), {
  loadableGenerated: {
    modules: [653488]
  },
  ssr: false
});
let eE = false;
let eA = new Set();
let eS = new Set();
function AppProviders2({
  Component: _Viewe,
  pageProps = {}
} = {}) {
  let s = pageProps._superjson ? R.deserialize(pageProps) : pageProps,
    {
      siteLocale,
      siteMessages,
      appLocale
    } = pageProps,
    l = !!siteLocale,
    d = !l && !!appLocale,
    c = !l && !d;
  ea.useEffect(() => {
    Localization_p();
  }, []), ea.useEffect(() => {
    RightToLeftLayoutUtilities_O(i18n.locale);
    let e = i18n.on("change", () => {
      RightToLeftLayoutUtilities_O(i18n.locale);
    });
    return c && f(), e;
  }, [c]), l || !eE && (eE = true, i18n.load("en", English.messages), i18n.locale || i18n.activate("en")), l && (({
    siteLocale: e,
    siteMessages: t
  }) => {
    i18n.locale === e && eA.has(e) || (eA.add(e), i18n.load(e, t), i18n.activate(e, Localization_f(e)));
  })({
    siteLocale,
    siteMessages
  }), d && (e => {
    if (i18n.locale === e) return;
    let t = G.get(e) || null;
    if (!t) {
      eS.has(e) || (eS.add(e), (0, LocalizationApi.f)(e).finally(() => eS.delete(e)));
      return;
    }
    i18n.load(e, t), i18n.activate(e, Localization_f(e));
  })(appLocale);
  let u = ea.useMemo(() => null, [l, siteLocale, siteMessages]),
    m = ea.useMemo(() => null, [d, appLocale]),
    f = async () => {
      let e = LocaleCookie_D();
      e && "en" !== e && (await (0, LocalizationApi.f)(e));
    },
    p = (0, NextRouter.useRouter)();
  if (p.query?.debugMode === "storage") return <StorageDebug_f />;
  let h = !!s?.org,
    g = !ChatStorageSection2.f && !h && MarketingRouteCatalog_Q(p.pathname);
  return "/sandbox" === p.pathname ? <_Viewe {...s} /> : <StorageErrorNotice>
        {<ServerHostConfigContext_U value={s.serverHostConfig}>
            {<SiteLocationContext_U value={siteLocale}>
                {<I18nProvider i18n={u || m || i18n}>
                    {[d ? <H locale={appLocale} /> : null, <AppProvidersView>
                        {<Session_U>
                            {<McpConnectorProvider_U>
                                {[<HostedUserProvider_U>
                                    {<PopupStackContext_U>
                                        {[<StyledJsxStyle.default id={"76792b7607d818f0"} dynamic={[ex.style.fontFamily]}>{`body{--font-inter:${ex.style.fontFamily}}`}</StyledJsxStyle.default>, g ? <ReactJsxRuntime.Fragment>
                                              {[<LazySaleBanner />, <div className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " relative flow-root"}>
                                                  {<_Viewe {...s} className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " " + (s && null != s.className && s.className || "")} />}
                                                </div>]}
                                            </ReactJsxRuntime.Fragment> : <_Viewe {...s} className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " " + (s && null != s.className && s.className || "")} />, s.serverHostConfig?.firstParty ? <LazyStaleVersionReloadDialog /> : null]}
                                      </PopupStackContext_U>}
                                  </HostedUserProvider_U>, <Toaster toastOptions={{
                  success: {
                    style: {
                      background: "#5ec269",
                      color: "white"
                    }
                  },
                  error: {
                    style: {
                      background: "#cb4538",
                      color: "white"
                    }
                  }
                }} />]}
                              </McpConnectorProvider_U>}
                          </Session_U>}
                      </AppProvidersView>]}
                  </I18nProvider>}
              </SiteLocationContext_U>}
          </ServerHostConfigContext_U>}
      </StorageErrorNotice>;
}
AppProvidersApi = {
  default: AppProviders2
};
export default AppProvidersApi.default;
export { AppProvidersApi };
export { q, el };
