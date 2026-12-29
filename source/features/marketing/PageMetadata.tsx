import { renderAppleStartupImages } from "./renderAppleStartupImages.tsx";
import { guidePagePatterns } from "./guidePagePatterns.ts";
import { splitRouteSegments } from "./splitRouteSegments.ts";
import { DYNAMIC_ROUTE_SEGMENT_PATTERN } from "./DYNAMIC_ROUTE_SEGMENT_PATTERN.ts";
import { getInstanceBaseHostname } from "../../services/browser/RuntimeEnvironment.ts";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.ts";
import PublicSiteRouting from "../../i18n/PublicSiteRouting.ts";
import { useSiteLocale, buildLocalizedUrl } from "../../application/SiteLocationContext.tsx";
import { useTheme } from "../../application/useTheme.ts";
import { useLingui } from "@lingui/react";
import { useRouter } from "next/router";
import * as NextHead from "next/head";
import { getThemeStyles } from "../../shared/themes/getThemeStyles.ts";
import type { HostConfig } from "../../shared/types";

function matchesRoutePattern({ route, path }: { route: string; path: string }) {
  const routeSegments = splitRouteSegments(route);
  const segments = splitRouteSegments(path);
  return (
    routeSegments.length === segments.length &&
    routeSegments.every(
      (routeSegment, index) =>
        routeSegment === segments[index] || DYNAMIC_ROUTE_SEGMENT_PATTERN.test(routeSegment),
    )
  );
}

function getPathWithPageNumber(url: string) {
  const { pathname, searchParams } = new URL(url, PublicSiteRouting.FIRST_PARTY_URL);
  const pageNumber = Number(searchParams.get("page"));
  return pageNumber > 1 ? `${pathname}?page=${pageNumber}` : pathname;
}

interface GetLocalizedPageLinksInput {
  path: string;
  canonicalURL: any;
  siteLocale: string;
}

function getLocalizedPageLinks({
  path: localizedPath,
  canonicalURL: canonicalOverride,
  siteLocale,
}: GetLocalizedPageLinksInput) {
  const canonicalURL =
    canonicalOverride || PublicSiteRouting.FIRST_PARTY_URL + getPathWithPageNumber(localizedPath);
  const localizedUrl = buildLocalizedUrl(canonicalURL, siteLocale);
  const path = SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(localizedPath);
  const items =
    path &&
    guidePagePatterns.some((guidePagePattern) =>
      matchesRoutePattern({
        route: guidePagePattern,
        path,
      }),
    )
      ? SiteLocaleAndPathUtilities.INDEXABLE_LOCALES.filter(
          (item) => item === SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE,
        )
      : SiteLocaleAndPathUtilities.INDEXABLE_LOCALES;
  const alternateLinks = items.map((item) => (
    <link
      rel="alternate"
      hrefLang={item}
      href={buildLocalizedUrl(localizedUrl, item)}
      key={`alternate-${item}`}
    />
  ));
  return {
    selfURL: localizedUrl,
    tags: [
      <link rel="canonical" href={localizedUrl} key="canonical" />,
      ...alternateLinks,
      <link
        rel="alternate"
        hrefLang="x-default"
        href={buildLocalizedUrl(localizedUrl, SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE)}
        key="alternate-x-default"
      />,
      items.includes(siteLocale) ? null : (
        <meta name="robots" content="noindex, follow" key="site-locale-robots" />
      ),
    ],
  };
}

interface PageMetadataProps {
  title?: string;
  showNotification?: boolean;
  description?: string | null | undefined;
  hostConfig?: HostConfig;
  overridePosterURL?: boolean;
  canonicalURL?: boolean;
  darkMode?: any;
}

export function PageMetadata({
  title,
  showNotification = false,
  description,
  hostConfig,
  overridePosterURL,
  canonicalURL,
  darkMode = null,
}: PageMetadataProps) {
  const { _ } = useLingui();
  const { isDarkMode } = useTheme();
  const router = useRouter();
  const siteLocale = useSiteLocale();
  const canonicalLinks =
    siteLocale && !hostConfig
      ? getLocalizedPageLinks({
          path: router.asPath,
          canonicalURL,
          siteLocale,
        })
      : null;
  const siteTitle = hostConfig
    ? hostConfig.brand +
      " – " +
      (hostConfig.tagline ||
        _({
          id: "w5Zke5" /* Private AI Workspace */,
        }))
    : _({
        id: "dHGVsO" /* TypingMind — Advanced chat UI for AI models */,
      });
  const pageTitle = (showNotification ? "(*) " : "") + (title || siteTitle);
  const siteURL = hostConfig
    ? hostConfig.hostname
      ? "https://" + hostConfig.hostname + "/"
      : `https://${hostConfig.subdomain}.${getInstanceBaseHostname()}/`
    : canonicalLinks?.selfURL || "https://www.typingmind.com";
  const text =
    hostConfig &&
    `${siteURL}api/poster?name=${encodeURIComponent(hostConfig.name)}&tagline=${encodeURIComponent(hostConfig.tagline || "Private AI Workspace")}&logo=${hostConfig.logoURL}`;
  const posterURL =
    overridePosterURL ||
    hostConfig?.posterURL ||
    text ||
    "https://image.social/get?url=typingmind.com";
  const defaultDescription = _({
    id: "_hh0en" /* Chat with AI using your API keys. Pay only for what you use. ChatGPT, Gemini, Claude, and... */,
  });
  const pageDescription =
    hostConfig?.description || (description === undefined ? defaultDescription : description);
  const href = hostConfig ? "/api/manifest" : "/manifest.json";
  const logoURL = hostConfig?.logoURL;
  return (
    <NextHead.default>
      <title>{pageTitle}</title>
      <meta name="title" content={pageTitle} />
      <meta name="description" content={pageDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteURL} key="og:url" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={posterURL} />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={siteURL} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={posterURL} />
      <meta name="viewport" content="initial-scale=1, viewport-fit=cover" />
      {canonicalLinks ? canonicalLinks.tags : null}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black" />
      <link rel="apple-touch-icon" sizes="152x152" href={logoURL || "/apple-icon-152x152.png"} />
      <link rel="apple-touch-icon" sizes="180x180" href={logoURL || "/apple-icon-180x180.png"} />
      <link
        rel="icon"
        type="image/png"
        sizes="192x192"
        href={logoURL || "/android-icon-192x192.png"}
      />
      <link rel="icon" type="image/png" sizes="32x32" href={logoURL || "/favicon-32x32.png"} />
      <link rel="icon" type="image/png" sizes="96x96" href={logoURL || "/favicon-96x96.png"} />
      <link rel="icon" type="image/png" sizes="16x16" href={logoURL || "/favicon-16x16.png"} />
      <link rel="manifest" href={href} />
      <meta name="msapplication-TileImage" content={logoURL || "/ms-icon-144x144.png"} />
      {hostConfig?.hosted ? null : renderAppleStartupImages()}
      {(darkMode === null ? isDarkMode : darkMode) ? (
        <>
          <meta name="msapplication-TileColor" content="#27272a" />
          <meta name="theme-color" content="#27272a" />
          <style>{`
              html {
                color-scheme: dark;
              }
            `}</style>
        </>
      ) : (
        <>
          <meta name="msapplication-TileColor" content="#ffffff" />
          <meta name="theme-color" content="#ffffff" />
        </>
      )}
      {hostConfig?.themeSettings ? (
        <style>
          {hostConfig.themeSettings.selected !== "custom"
            ? getThemeStyles(hostConfig.themeSettings.selected)
            : hostConfig.themeSettings.css}
        </style>
      ) : null}
    </NextHead.default>
  );
}
