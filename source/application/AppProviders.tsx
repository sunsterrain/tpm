import { Box } from "../shared/ui/Box.tsx";
import superjson from "superjson";
import { loadLocale, resolveLocaleAlias, captureAttributionFromUrl } from "../i18n/Localization.ts";
import dynamic from "next/dynamic";
import English from "../i18n/English.ts";
import { applyLocaleToDocument } from "../i18n/RightToLeftLayoutUtilities.ts";
import { Provider } from "../i18n/DirectionProvider.tsx";
import { useTextDirection } from "../i18n/useTextDirection.ts";
import { polyfillFindLastIndex } from "../shared/utils/browser.ts";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { useEffect, useMemo } from "react";
import { StorageDebug } from "../features/settings/StorageDebug.tsx";
import { isMarketingRoute } from "../i18n/MarketingRouteCatalog.ts";
import { McpConnectorProvider } from "../features/plugins/McpConnectorProvider.tsx";
import { PopupStackProvider } from "../shared/ui/PopupStackContext.tsx";
import { SessionProvider } from "../services/sync/SessionProvider.tsx";
import { HostedUserProvider } from "../features/account/HostedUserProvider.tsx";
import { resolveStoredLocale } from "../i18n/LocaleCookie.ts";
import { useRouter } from "next/router";
import { Toaster } from "react-hot-toast";
import { IS_SELF_HOSTED_BUILD } from "../services/storage/ChatStorage.ts";
import type { HostConfig } from "../shared/types";
import { DEFAULT_HOST_CONFIG, ServerHostConfigContext } from "../services/api/serverHostConfig.ts";
import { SiteLocationProvider } from "./SiteLocationContext.tsx";
import { localeLoaders } from "./localeLoaders.ts";
import { StorageErrorNotice } from "./StorageErrorNotice.tsx";
import { map } from "./appProvidersHelpers.ts";
import type { ElementType, ReactNode } from "react";

function ServerHostConfigProvider({
  children,
  serverHostConfig,
}: {
  children: ReactNode;
  serverHostConfig: HostConfig;
}) {
  return (
    <ServerHostConfigContext.Provider value={serverHostConfig || DEFAULT_HOST_CONFIG}>
      {children}
    </ServerHostConfigContext.Provider>
  );
}

function LocaleMessagesLoader({ locale }: { locale: string }) {
  const LocaleLoader = Object.hasOwn(localeLoaders, locale) ? localeLoaders[locale!] : null;
  if (LocaleLoader) {
    return <LocaleLoader />;
  }
  return null;
}

function AppShellProviders({ children }: { children: ReactNode }) {
  const { direction } = useTextDirection();
  return <Provider dir={direction}>{children}</Provider>;
}

polyfillFindLastIndex();
const LazyStaleVersionReloadDialog = dynamic(
  () =>
    import("./StaleVersionReloadDialog.tsx").then((module) => module.StaleVersionReloadDialogApi),
  {
    ssr: false,
  },
);

const LazySaleBanner = dynamic(
  () => import("../features/marketing/SaleBanner.tsx").then((module) => module.SaleBannerApi),
  {
    ssr: false,
  },
);

let isServiceWorkerSetUp = false;
const loadedLocales = new Set();
const loadingLocales = new Set();
function activateLocale(locale: string) {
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

function App({ Component, pageProps = {} }: { Component?: any; pageProps?: any } = {}) {
  const chatRuntimeContext = pageProps._superjson ? superjson.deserialize(pageProps) : pageProps;
  const { siteLocale, siteMessages, appLocale } = pageProps;
  const hasSiteLocale = !!siteLocale;
  const isAppLocaleOnly = !hasSiteLocale && !!appLocale;
  const usesDefaultLocale = !hasSiteLocale && !isAppLocaleOnly;
  useEffect(() => {
    captureAttributionFromUrl();
  }, []);
  useEffect(() => {
    applyLocaleToDocument(i18n.locale);
    const unsubscribe = i18n.on("change", () => {
      applyLocaleToDocument(i18n.locale);
    });
    if (usesDefaultLocale) {
      loadStoredLocale();
    }
    return unsubscribe;
  }, [usesDefaultLocale]);
  if (!hasSiteLocale && !isServiceWorkerSetUp) {
    isServiceWorkerSetUp = true;
    i18n.load("en", English.messages as any);
    if (!i18n.locale) {
      i18n.activate("en");
    }
  }
  if (hasSiteLocale) {
    if (!(i18n.locale === siteLocale && loadedLocales.has(siteLocale))) {
      loadedLocales.add(siteLocale);
      i18n.load(siteLocale, siteMessages);
      i18n.activate(siteLocale, resolveLocaleAlias(siteLocale));
    }
  }
  if (isAppLocaleOnly) {
    activateLocale(appLocale);
  }
  const siteI18n = useMemo(() => null, [hasSiteLocale, siteLocale, siteMessages]);
  const appI18n = useMemo(() => null, [isAppLocaleOnly, appLocale]);
  const loadStoredLocale = async () => {
    const storedLocale = resolveStoredLocale();
    if (storedLocale && storedLocale !== "en") {
      await loadLocale(storedLocale);
    }
  };
  const nextRouter = useRouter();
  if (nextRouter.query?.debugMode === "storage") return <StorageDebug />;
  const hasOrg = !!chatRuntimeContext?.org;
  const isPublicMarketingPage =
    !IS_SELF_HOSTED_BUILD && !hasOrg && isMarketingRoute(nextRouter.pathname);
  return nextRouter.pathname === "/sandbox" ? (
    <Component {...chatRuntimeContext} />
  ) : (
    <StorageErrorNotice>
      <ServerHostConfigProvider serverHostConfig={chatRuntimeContext.serverHostConfig}>
        <SiteLocationProvider siteLocale={siteLocale}>
          <I18nProvider i18n={siteI18n || appI18n || i18n}>
            {isAppLocaleOnly ? <LocaleMessagesLoader locale={appLocale} /> : null}
            <AppShellProviders>
              <SessionProvider>
                <McpConnectorProvider>
                  <HostedUserProvider>
                    <PopupStackProvider>
                      {isPublicMarketingPage ? (
                        <>
                          <LazySaleBanner />
                          <Box position="relative" className="flow-root">
                            <Component {...chatRuntimeContext} />
                          </Box>
                        </>
                      ) : (
                        <Component {...chatRuntimeContext} />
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
