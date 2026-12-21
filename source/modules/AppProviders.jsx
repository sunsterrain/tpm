import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as StyledJsxStylePackage from "styled-jsx/style";
const StyledJsxStyleImport = StyledJsxStylePackage;
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import * as SuperjsonPackage from "superjson";
const SuperjsonImport = SuperjsonPackage;
import { LocalizationApi as LocalizationApiImport } from "./Localization.jsx";
import * as NextDynamicPackage from "next/dynamic";
const NextDynamicImport = NextDynamicPackage;
import { EnglishApi as EnglishApiImport } from "./English.jsx";
import { LocalizationSection2 as LocalizationSection2Import } from "./Localization.jsx";
import { RightToLeftLayoutUtilitiesApi as RightToLeftLayoutUtilitiesApiImport } from "./i18n/RightToLeftLayoutUtilities.jsx";
import { DirectionProviderApi as DirectionProviderApiImport } from "./i18n/DirectionProvider.jsx";
import { TextDirectionHookApi as TextDirectionHookApiImport } from "./i18n/TextDirectionHook.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { StorageApi as StorageApiImport } from "./Storage.jsx";
import { StorageDebugApi as StorageDebugApiImport } from "./StorageDebug.jsx";
import { MarketingRouteCatalogApi as MarketingRouteCatalogApiImport } from "./i18n/MarketingRouteCatalog.jsx";
import { McpConnectorProviderApi as McpConnectorProviderApiImport } from "./plugins/McpConnectorProvider.jsx";
import { PopupStackContextApi as PopupStackContextApiImport } from "./state/PopupStackContext.jsx";
import { SessionApi as SessionApiImport } from "./Session.jsx";
import { HostedUserProviderApi as HostedUserProviderApiImport } from "./account/HostedUserProvider.jsx";
import { LocaleCookieApi as LocaleCookieApiImport } from "./LocaleCookie.jsx";
import { LocalizationSection1 as LocalizationSection1Import } from "./Localization.jsx";
import * as FontPackage from "./Font.js";
const FontImport = FontPackage;
import * as NextRouterPackage from "next/router";
const NextRouterImport = NextRouterPackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ServerHostConfigContextApi as ServerHostConfigContextApiImport } from "./state/ServerHostConfigContext.jsx";
import { SiteLocationContextApi as SiteLocationContextApiImport } from "./state/SiteLocationContext.jsx";
let AppProvidersApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var StyledJsxStyle = StyledJsxStyleImport;
JsCookieImport;
const R = SuperjsonImport.default;
var LocalizationApi = LocalizationApiImport;
var NextDynamic = NextDynamicImport;
var EnglishApi = EnglishApiImport;
let G = new Map([["en", EnglishApi.default.messages]]);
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
import { createLazymodule128536 } from "./AppProvidersParts/Lazymodule128536.jsx";
let Lazymodule128536 = createLazymodule128536();
function H({
  locale
}) {
  let _Viewr = Object.hasOwn(Lazymodule128536, locale) ? Lazymodule128536[locale] : null;
  return _Viewr ? <_Viewr /> : null;
}
var LocalizationSection2 = LocalizationSection2Import;
var RightToLeftLayoutUtilitiesApi = RightToLeftLayoutUtilitiesApiImport;
var DirectionProviderApi = DirectionProviderApiImport;
var DirectionProviderApi = DirectionProviderApi;
var TextDirectionHookApi = TextDirectionHookApiImport;
function AppProvidersView({
  children
}) {
  let {
    direction
  } = (0, TextDirectionHookApi.f)();
  return <DirectionProviderApi.Provider dir={direction}>{children}</DirectionProviderApi.Provider>;
}
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LinguiCore = LinguiCoreImport;
var LinguiReact = LinguiReactImport;
var React = ReactImport;
var ea = React;
var SentryBrowser = SentryBrowserImport;
var StorageApi = StorageApiImport;
import { AppCrashReloadButtonView } from "./AppProvidersParts/AppCrashReloadButtonView.jsx";
var StorageDebugApi = StorageDebugApiImport;
let el = e => {
  if (!e) return false;
  let t = e.message || "";
  return "QuotaExceededError" === e.name || "NS_ERROR_DOM_QUOTA_REACHED" === e.name || 22 === e.code || 1014 === e.code || /quota|exceeded the quota|exceed(ed)?.*storage/i.test(t);
};
import { createAppProvidersView2 } from "./AppProvidersParts/AppProvidersView2.jsx";
const AppProvidersView2 = createAppProvidersView2();
var MarketingRouteCatalogApi = MarketingRouteCatalogApiImport;
var McpConnectorProviderApi = McpConnectorProviderApiImport;
var PopupStackContextApi = PopupStackContextApiImport;
var SessionApi = SessionApiImport;
var HostedUserProviderApi = HostedUserProviderApiImport;
var LocaleCookieApi = LocaleCookieApiImport;
var LocalizationSection1 = LocalizationSection1Import;
var Font = FontImport;
let ex = {
  className: Font.default.className,
  style: {
    fontFamily: "'Inter', 'Inter Fallback'",
    fontStyle: "normal"
  }
};
null != Font.default.variable && (ex.variable = Font.default.variable);
var NextRouter = NextRouterImport;
var ReactHotToast = ReactHotToastImport;
var ChatStorageSection2 = ChatStorageSection2Import;
var ServerHostConfigContextApi = ServerHostConfigContextApiImport;
var SiteLocationContextApi = SiteLocationContextApiImport;
(0, ChatUtilitiesApi.fi)();
let Lazymodule548582 = (0, NextDynamic.default)(() => import("./state/StaleVersionReloadDialog.jsx").then(m => m.StaleVersionReloadDialogApi), {
  loadableGenerated: {
    modules: [53534]
  },
  ssr: false
});
let Lazymodule58678 = (0, NextDynamic.default)(() => import("./marketing/SaleBanner.jsx").then(m => m.SaleBannerApi), {
  loadableGenerated: {
    modules: [653488]
  },
  ssr: false
});
let eE = false;
let eA = new Set();
let eS = new Set();
AppProvidersApi = {
  default: function AppProviders({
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
    (0, React.useEffect)(() => {
      (0, LocalizationSection1.p)();
    }, []), (0, React.useEffect)(() => {
      (0, RightToLeftLayoutUtilitiesApi.O)(LinguiCore.f.locale);
      let e = LinguiCore.f.on("change", () => {
        (0, RightToLeftLayoutUtilitiesApi.O)(LinguiCore.f.locale);
      });
      return c && f(), e;
    }, [c]), l || !eE && (eE = true, LinguiCore.f.load("en", EnglishApi.default.messages), LinguiCore.f.locale || LinguiCore.f.activate("en")), l && (({
      siteLocale: e,
      siteMessages: t
    }) => {
      LinguiCore.f.locale === e && eA.has(e) || (eA.add(e), LinguiCore.f.load(e, t), LinguiCore.f.activate(e, (0, LocalizationSection2.f)(e)));
    })({
      siteLocale,
      siteMessages
    }), d && (e => {
      if (LinguiCore.f.locale === e) return;
      let t = G.get(e) || null;
      if (!t) {
        eS.has(e) || (eS.add(e), (0, LocalizationApi.f)(e).finally(() => eS.delete(e)));
        return;
      }
      LinguiCore.f.load(e, t), LinguiCore.f.activate(e, (0, LocalizationSection2.f)(e));
    })(appLocale);
    let u = (0, React.useMemo)(() => null, [l, siteLocale, siteMessages]),
      m = (0, React.useMemo)(() => null, [d, appLocale]),
      f = async () => {
        let e = (0, LocaleCookieApi.D)();
        e && "en" !== e && (await (0, LocalizationApi.f)(e));
      },
      p = (0, NextRouter.useRouter)();
    if (p.query?.debugMode === "storage") return <StorageDebugApi.f />;
    let h = !!s?.org,
      g = !ChatStorageSection2.f && !h && (0, MarketingRouteCatalogApi.Q)(p.pathname);
    return "/sandbox" === p.pathname ? <_Viewe {...s} /> : <AppProvidersView2>
        {<ServerHostConfigContextApi.U value={s.serverHostConfig}>
            {<SiteLocationContextApi.U value={siteLocale}>
                {<LinguiReact.T i18n={u || m || LinguiCore.f}>
                    {[d ? <H locale={appLocale} /> : null, <AppProvidersView>
                        {<SessionApi.U>
                            {<McpConnectorProviderApi.U>
                                {[<HostedUserProviderApi.U>
                                    {<PopupStackContextApi.U>
                                        {[<StyledJsxStyle.default id={"76792b7607d818f0"} dynamic={[ex.style.fontFamily]}>{`body{--font-inter:${ex.style.fontFamily}}`}</StyledJsxStyle.default>, g ? <ReactJsxRuntime.Fragment>
                                              {[<Lazymodule58678 />, <div className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " relative flow-root"}>
                                                  {<_Viewe {...s} className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " " + (s && null != s.className && s.className || "")} />}
                                                </div>]}
                                            </ReactJsxRuntime.Fragment> : <_Viewe {...s} className={StyledJsxStyle.default.dynamic([["76792b7607d818f0", [ex.style.fontFamily]]]) + " " + (s && null != s.className && s.className || "")} />, s.serverHostConfig?.firstParty ? <Lazymodule548582 /> : null]}
                                      </PopupStackContextApi.U>}
                                  </HostedUserProviderApi.U>, <ReactHotToast.K toastOptions={{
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
                              </McpConnectorProviderApi.U>}
                          </SessionApi.U>}
                      </AppProvidersView>]}
                  </LinguiReact.T>}
              </SiteLocationContextApi.U>}
          </ServerHostConfigContextApi.U>}
      </AppProvidersView2>;
  }
};
export default AppProvidersApi.default;
export { AppProvidersApi };
export { q, StorageApi, LinguiCore, el, SentryBrowser, StorageDebugApi };
