import * as StyledJsxStyle from "styled-jsx/style";
import superjson from "superjson";
import {
  loadLocale,
  resolveLocaleAlias,
  captureAttributionFromUrl,
} from "../i18n/Localization.js";
import dynamic from "next/dynamic";
import English from "../i18n/English.js";
import { applyLocaleToDocument } from "../i18n/RightToLeftLayoutUtilities.js";
import { Provider } from "../i18n/DirectionProvider.jsx";
import { useTextDirection } from "../i18n/useTextDirection.js";
import { polyfillFindLastIndex } from "../shared/utils/browser.js";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { useEffect, useMemo } from "react";
import { StorageDebug } from "../services/storage/StorageDebug.jsx";
import { isMarketingRoute } from "../i18n/MarketingRouteCatalog.js";
import { McpConnectorProvider } from "../features/plugins/McpConnectorProvider.jsx";
import { PopupStackProvider } from "./PopupStackContext.jsx";
import { SessionProvider } from "../services/sync/SessionProvider.jsx";
import { HostedUserProvider } from "../features/account/HostedUserProvider.jsx";
import { resolveStoredLocale } from "../i18n/LocaleCookie.js";
import * as Font from "../shared/ui/Font.js";
import { useRouter } from "next/router";
import { Toaster } from "react-hot-toast";
import { IS_SELF_HOSTED_BUILD } from "../services/storage/ChatStorage.jsx";
import { ServerHostConfigProvider } from "./ServerHostConfigContext.jsx";
import { SiteLocationProvider } from "./SiteLocationContext.jsx";
import { localeLoaders } from "./localeLoaders.js";
import { StorageErrorNotice } from "./StorageErrorNotice.jsx";
import { map } from "./appProvidersHelpers.js";

function LocaleMessagesLoader({ locale }) {
  const LocaleLoader = Object.hasOwn(localeLoaders, locale)
    ? localeLoaders[locale]
    : null;
  if (LocaleLoader) {
    return <LocaleLoader />;
  }
  return null;
}

function AppShellProviders({ children }) {
  const { direction } = useTextDirection();
  return <Provider dir={direction}>{children}</Provider>;
}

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
    import("./StaleVersionReloadDialog.jsx").then(
      (module) => module.StaleVersionReloadDialogApi,
    ),
  {
    ssr: false,
  },
);

const LazySaleBanner = dynamic(
  () =>
    import("../features/marketing/SaleBanner.jsx").then(
      (module) => module.SaleBannerApi,
    ),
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

function App({ Component, pageProps = {} } = {}) {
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
    <Component {...chatRuntimeContext} />
  ) : (
    <StorageErrorNotice>
      <ServerHostConfigProvider
        serverHostConfig={chatRuntimeContext.serverHostConfig}
      >
        <SiteLocationProvider siteLocale={siteLocale}>
          <I18nProvider i18n={siteI18n || appI18n || i18n}>
            {isMissing ? <LocaleMessagesLoader locale={appLocale} /> : null}
            <AppShellProviders>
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
                            <Component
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
                        <Component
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
            </AppShellProviders>
          </I18nProvider>
        </SiteLocationProvider>
      </ServerHostConfigProvider>
    </StorageErrorNotice>
  );
}

export default App;
