import * as ReactJsxRuntime from "react/jsx-runtime";
import * as StyledJsxStyle from "styled-jsx/style";
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"],
};
import * as SuperjsonImport from "superjson";
import { LocalizationApi as LocalizationApiImport } from "./Localization.jsx";
import * as NextDynamic from "next/dynamic";
import English from "./English.jsx";
import { resolveLocaleAlias } from "./Localization.jsx";
import { applyLocaleToDocument } from "./i18n/RightToLeftLayoutUtilities.jsx";
import { DirectionProviderApi as DirectionProviderApiImport } from "./i18n/DirectionProvider.jsx";
import { TextDirectionHook } from "./i18n/TextDirectionHook.jsx";
import { polyfillFindLastIndex } from "./ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import * as ea from "react";
import "@sentry/browser";
import "./Storage.jsx";
import { StorageDebug } from "./StorageDebug.jsx";
import { isMarketingRoute } from "./i18n/MarketingRouteCatalog.jsx";
import { McpConnectorProvider } from "./plugins/McpConnectorProvider.jsx";
import { PopupStackProvider } from "./state/PopupStackContext.jsx";
import { SessionProvider } from "./Session.jsx";
import { HostedUserProvider } from "./account/HostedUserProvider.jsx";
import { resolveStoredLocale } from "./LocaleCookie.jsx";
import { captureAttributionFromUrl } from "./Localization.jsx";
import * as Font from "./Font.js";
import * as NextRouter from "next/router";
import { Toaster } from "react-hot-toast";
import { ChatStorageSection2 as ChatStorageSection2Import } from "./ChatStorage.jsx";
import { ServerHostConfigProvider } from "./state/ServerHostConfigContext.jsx";
import { SiteLocationProvider } from "./state/SiteLocationContext.jsx";
let AppProvidersApi;
JsCookieImport;
const default2 = SuperjsonImport.default;
var LocalizationApi = LocalizationApiImport;
let map = new Map([["en", English.messages]]);
let helper = () => null;
let registerLocaleMessages = (value) => (value2) => {
  (({ locale, messages }) => {
    map.set(locale, messages);
  })({
    locale: value,
    messages: value2.messages,
  });
  return helper;
};
import { createLocaleLoaders } from "./AppProvidersParts/localeLoaders.jsx";
let localeLoaders = createLocaleLoaders();
function Component({ locale }) {
  let _Viewr = Object.hasOwn(localeLoaders, locale)
    ? localeLoaders[locale]
    : null;
  return _Viewr ? <_Viewr /> : null;
}
var DirectionProviderApi = DirectionProviderApiImport;
var DirectionProviderApi = DirectionProviderApi;
function AppProvidersView({ children }) {
  let { direction } = TextDirectionHook();
  return (
    <DirectionProviderApi.Provider dir={direction}>
      {children}
    </DirectionProviderApi.Provider>
  );
}
import "./AppProvidersParts/AppCrashReloadButtonView.jsx";
let isStorageQuotaError = (value) => {
  if (!value) return false;
  let message = value.message || "";
  return (
    "QuotaExceededError" === value.name ||
    "NS_ERROR_DOM_QUOTA_REACHED" === value.name ||
    22 === value.code ||
    1014 === value.code ||
    /quota|exceeded the quota|exceed(ed)?.*storage/i.test(message)
  );
};
import { createStorageErrorNotice } from "./AppProvidersParts/StorageErrorNotice.jsx";
const StorageErrorNotice = createStorageErrorNotice();
let element = {
  className: Font.default.className,
  style: {
    fontFamily: "'Inter', 'Inter Fallback'",
    fontStyle: "normal",
  },
};
null != Font.default.variable && (element.variable = Font.default.variable);
var ChatStorageSection2 = ChatStorageSection2Import;
polyfillFindLastIndex();
let LazyStaleVersionReloadDialog = (0, NextDynamic.default)(
  () =>
    import("./state/StaleVersionReloadDialog.jsx").then(
      (result) => result.StaleVersionReloadDialogApi,
    ),
  {
    loadableGenerated: {
      modules: [53534],
    },
    ssr: false,
  },
);
let LazySaleBanner = (0, NextDynamic.default)(
  () =>
    import("./marketing/SaleBanner.jsx").then((result) => result.SaleBannerApi),
  {
    loadableGenerated: {
      modules: [653488],
    },
    ssr: false,
  },
);
let flag = false;
let set = new Set();
let set2 = new Set();
function AppProviders2({ Component: _Viewe, pageProps = {} } = {}) {
  let value = pageProps._superjson
      ? default2.deserialize(pageProps)
      : pageProps,
    { siteLocale, siteMessages, appLocale } = pageProps,
    isMissing = !!siteLocale,
    isMissing2 = !isMissing && !!appLocale,
    isMissing3 = !isMissing && !isMissing2;
  ea.useEffect(() => {
    captureAttributionFromUrl();
  }, []);
  ea.useEffect(() => {
    applyLocaleToDocument(i18n.locale);
    let value2 = i18n.on("change", () => {
      applyLocaleToDocument(i18n.locale);
    });
    isMissing3 && callback();
    return value2;
  }, [isMissing3]);
  if (!isMissing) {
    if (!flag) {
      flag = true;
      i18n.load("en", English.messages);
      i18n.locale || i18n.activate("en");
    }
  }
  isMissing &&
    (({ siteLocale: siteLocale2, siteMessages: siteMessages2 }) => {
      if (!(i18n.locale === siteLocale2 && set.has(siteLocale2))) {
        set.add(siteLocale2);
        i18n.load(siteLocale2, siteMessages2);
        i18n.activate(siteLocale2, resolveLocaleAlias(siteLocale2));
      }
    })({
      siteLocale,
      siteMessages,
    });
  isMissing2 &&
    ((value2) => {
      if (i18n.locale === value2) return;
      let value3 = map.get(value2) || null;
      if (!value3) {
        if (!set2.has(value2)) {
          set2.add(value2);
          (0, LocalizationApi.f)(value2).finally(() => set2.delete(value2));
        }
        return;
      }
      i18n.load(value2, value3);
      i18n.activate(value2, resolveLocaleAlias(value2));
    })(appLocale);
  let value4 = ea.useMemo(() => null, [isMissing, siteLocale, siteMessages]),
    value5 = ea.useMemo(() => null, [isMissing2, appLocale]),
    callback = async () => {
      let storedLocale = resolveStoredLocale();
      storedLocale &&
        "en" !== storedLocale &&
        (await (0, LocalizationApi.f)(storedLocale));
    },
    value6 = (0, NextRouter.useRouter)();
  if (value6.query?.debugMode === "storage") return <StorageDebug />;
  let isMissing4 = !!value?.org,
    isMissing5 =
      !ChatStorageSection2.f &&
      !isMissing4 &&
      isMarketingRoute(value6.pathname);
  return "/sandbox" === value6.pathname ? (
    <_Viewe {...value} />
  ) : (
    <StorageErrorNotice>
      <ServerHostConfigProvider value={value.serverHostConfig}>
        <SiteLocationProvider value={siteLocale}>
          <I18nProvider i18n={value4 || value5 || i18n}>
            {isMissing2 ? <Component locale={appLocale} /> : null}
            <AppProvidersView>
              <SessionProvider>
                <McpConnectorProvider>
                  <HostedUserProvider>
                    <PopupStackProvider>
                      <StyledJsxStyle.default
                        id="76792b7607d818f0"
                        dynamic={[element.style.fontFamily]}
                      >{`body{--font-inter:${element.style.fontFamily}}`}</StyledJsxStyle.default>
                      {isMissing5 ? (
                        <ReactJsxRuntime.Fragment>
                          <LazySaleBanner />
                          <div
                            className={
                              StyledJsxStyle.default.dynamic([
                                [
                                  "76792b7607d818f0",
                                  [element.style.fontFamily],
                                ],
                              ]) + " relative flow-root"
                            }
                          >
                            <_Viewe
                              {...value}
                              className={
                                StyledJsxStyle.default.dynamic([
                                  [
                                    "76792b7607d818f0",
                                    [element.style.fontFamily],
                                  ],
                                ]) +
                                " " +
                                ((value &&
                                  null != value.className &&
                                  value.className) ||
                                  "")
                              }
                            />
                          </div>
                        </ReactJsxRuntime.Fragment>
                      ) : (
                        <_Viewe
                          {...value}
                          className={
                            StyledJsxStyle.default.dynamic([
                              ["76792b7607d818f0", [element.style.fontFamily]],
                            ]) +
                            " " +
                            ((value &&
                              null != value.className &&
                              value.className) ||
                              "")
                          }
                        />
                      )}
                      {value.serverHostConfig?.firstParty ? (
                        <LazyStaleVersionReloadDialog />
                      ) : null}
                    </PopupStackProvider>
                  </HostedUserProvider>
                  <Toaster
                    toastOptions={{
                      success: {
                        style: {
                          background: "#5ec269",
                          color: "white",
                        },
                      },
                      error: {
                        style: {
                          background: "#cb4538",
                          color: "white",
                        },
                      },
                    }}
                  />
                </McpConnectorProvider>
              </SessionProvider>
            </AppProvidersView>
          </I18nProvider>
        </SiteLocationProvider>
      </ServerHostConfigProvider>
    </StorageErrorNotice>
  );
}
AppProvidersApi = {
  default: AppProviders2,
};
export default AppProvidersApi.default;
export { AppProvidersApi };
export { registerLocaleMessages, isStorageQuotaError };
