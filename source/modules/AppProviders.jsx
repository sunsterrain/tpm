import * as StyledJsxStyle from "styled-jsx/style";
import superjson from "superjson";
import {
  loadLocale,
  resolveLocaleAlias,
  captureAttributionFromUrl,
} from "./Localization.jsx";
import dynamic from "next/dynamic";
import English from "./English.jsx";
import { applyLocaleToDocument } from "./i18n/RightToLeftLayoutUtilities.jsx";
import { Provider } from "./i18n/DirectionProvider.jsx";
import { useTextDirection } from "./i18n/TextDirectionHook.jsx";
import { polyfillFindLastIndex } from "./ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { useEffect, useMemo } from "react";
import "@sentry/browser";
import "./Storage.jsx";
import { StorageDebug } from "./StorageDebug.jsx";
import { isMarketingRoute } from "./i18n/MarketingRouteCatalog.jsx";
import { McpConnectorProvider } from "./plugins/McpConnectorProvider.jsx";
import { PopupStackProvider } from "./state/PopupStackContext.jsx";
import { SessionProvider } from "./Session.jsx";
import { HostedUserProvider } from "./account/HostedUserProvider.jsx";
import { resolveStoredLocale } from "./LocaleCookie.jsx";
import * as Font from "./Font.js";
import { useRouter } from "next/router";
import { Toaster } from "react-hot-toast";
import { IS_SELF_HOSTED_BUILD } from "./ChatStorage.jsx";
import { ServerHostConfigProvider } from "./state/ServerHostConfigContext.jsx";
import { SiteLocationProvider } from "./state/SiteLocationContext.jsx";
const map = new Map([["en", English.messages]]);
const renderNothing = () => null;
function storeLocaleMessages({ locale, messages }) {
  map.set(locale, messages);
}

const registerLocaleMessages = (locale) => (localeModule) => {
  storeLocaleMessages({
    locale,
    messages: localeModule.messages,
  });
  return renderNothing;
};
import { localeLoaders } from "./AppProvidersParts/localeLoaders.jsx";
function Component({ locale }) {
  const _Viewr = Object.hasOwn(localeLoaders, locale)
    ? localeLoaders[locale]
    : null;
  if (_Viewr) {
    return <_Viewr />;
  }
  return null;
}
function AppProvidersView({ children }) {
  const { direction } = useTextDirection();
  return <Provider dir={direction}>{children}</Provider>;
}
import "./AppProvidersParts/AppCrashReloadButton.jsx";
const isStorageQuotaError = (error) => {
  if (!error) return false;
  const message = error.message || "";
  return (
    error.name === "QuotaExceededError" ||
    error.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    error.code === 22 ||
    error.code === 1014 ||
    /quota|exceeded the quota|exceed(ed)?.*storage/i.test(message)
  );
};
import { StorageErrorNotice } from "./AppProvidersParts/StorageErrorNotice.jsx";
const element = {
  className: Font.default.className,
  style: {
    fontFamily: "'Inter', 'Inter Fallback'",
    fontStyle: "normal",
  },
};
if (Font.default.variable != null) {
  element.variable = Font.default.variable;
}
polyfillFindLastIndex();
const LazyStaleVersionReloadDialog = dynamic(
  () =>
    import("./state/StaleVersionReloadDialog.jsx").then(
      (module) => module.StaleVersionReloadDialogApi,
    ),
  {
    ssr: false,
  },
);
const LazySaleBanner = dynamic(
  () =>
    import("./marketing/SaleBanner.jsx").then((module) => module.SaleBannerApi),
  {
    ssr: false,
  },
);
let isServiceWorkerSetUp = false;
const set = new Set();
const loadingLocales = new Set();
function activateLocale(locale) {
  if (i18n.locale === locale) return;
  const localeMessages = map.get(locale) || null;
  if (!localeMessages) {
    if (!loadingLocales.has(locale)) {
      loadingLocales.add(locale);
      loadLocale(locale).finally(() => loadingLocales.delete(locale));
    }
    return;
  }
  i18n.load(locale, localeMessages);
  i18n.activate(locale, resolveLocaleAlias(locale));
}

function AppProviders2({ Component: _Viewe, pageProps = {} } = {}) {
  const chatRuntimeContext = pageProps._superjson
    ? superjson.deserialize(pageProps)
    : pageProps;
  const { siteLocale, siteMessages, appLocale } = pageProps;
  const hasSiteLocale = !!siteLocale;
  const isMissing = !hasSiteLocale && !!appLocale;
  const isMissing3 = !hasSiteLocale && !isMissing;
  useEffect(() => {
    captureAttributionFromUrl();
  }, []);
  useEffect(() => {
    applyLocaleToDocument(i18n.locale);
    const unsubscribe = i18n.on("change", () => {
      applyLocaleToDocument(i18n.locale);
    });
    if (isMissing3) {
      loadStoredLocale();
    }
    return unsubscribe;
  }, [isMissing3]);
  if (!hasSiteLocale && !isServiceWorkerSetUp) {
    isServiceWorkerSetUp = true;
    i18n.load("en", English.messages);
    if (!i18n.locale) {
      i18n.activate("en");
    }
  }
  if (hasSiteLocale) {
    if (!(i18n.locale === siteLocale && set.has(siteLocale))) {
      set.add(siteLocale);
      i18n.load(siteLocale, siteMessages);
      i18n.activate(siteLocale, resolveLocaleAlias(siteLocale));
    }
  }
  if (isMissing) {
    activateLocale(appLocale);
  }
  const siteI18n = useMemo(
    () => null,
    [hasSiteLocale, siteLocale, siteMessages],
  );
  const appI18n = useMemo(() => null, [isMissing, appLocale]);
  const loadStoredLocale = async () => {
    const storedLocale = resolveStoredLocale();
    if (storedLocale && storedLocale !== "en") {
      await loadLocale(storedLocale);
    }
  };
  const uRL = useRouter();
  if (uRL.query?.debugMode === "storage") return <StorageDebug />;
  const hasOrg = !!chatRuntimeContext?.org;
  const isMissing5 =
    !IS_SELF_HOSTED_BUILD && !hasOrg && isMarketingRoute(uRL.pathname);
  return uRL.pathname === "/sandbox" ? (
    <_Viewe {...chatRuntimeContext} />
  ) : (
    <StorageErrorNotice>
      <ServerHostConfigProvider
        serverHostConfig={chatRuntimeContext.serverHostConfig}
      >
        <SiteLocationProvider siteLocale={siteLocale}>
          <I18nProvider i18n={siteI18n || appI18n || i18n}>
            {isMissing ? <Component locale={appLocale} /> : null}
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
                        <>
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
                              {...chatRuntimeContext}
                              className={
                                StyledJsxStyle.default.dynamic([
                                  [
                                    "76792b7607d818f0",
                                    [element.style.fontFamily],
                                  ],
                                ]) +
                                " " +
                                ((chatRuntimeContext &&
                                  chatRuntimeContext.className != null &&
                                  chatRuntimeContext.className) ||
                                  "")
                              }
                            />
                          </div>
                        </>
                      ) : (
                        <_Viewe
                          {...chatRuntimeContext}
                          className={
                            StyledJsxStyle.default.dynamic([
                              ["76792b7607d818f0", [element.style.fontFamily]],
                            ]) +
                            " " +
                            ((chatRuntimeContext &&
                              chatRuntimeContext.className != null &&
                              chatRuntimeContext.className) ||
                              "")
                          }
                        />
                      )}
                      {chatRuntimeContext.serverHostConfig?.firstParty ? (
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
export default AppProviders2;
export { registerLocaleMessages, isStorageQuotaError };
