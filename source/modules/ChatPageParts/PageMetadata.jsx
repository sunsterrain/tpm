import {
  guidePagePatterns,
  splitRouteSegments,
  DYNAMIC_ROUTE_SEGMENT_PATTERN,
} from "../ChatPage.jsx";
import { getInstanceBaseHostname } from "../state/RuntimeEnvironment.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import {
  useSiteLocale,
  buildLocalizedUrl,
} from "../state/SiteLocationContext.jsx";
import { Theme } from "../Theme.jsx";
import { useLingui } from "@lingui/react";
import * as NextRouter from "next/router";
import * as NextHead from "next/head";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { buildPageMetadataCss } from "./PageMetadataFunctions/buildPageMetadataCss.jsx";
export function PageMetadata({
  title: title2,
  showNotification = false,
  description,
  hostConfig,
  overridePosterURL,
  canonicalURL,
  darkMode = null,
}) {
  let { _: _ } = useLingui(),
    { isDarkMode } = Theme(),
    value = (0, NextRouter.useRouter)(),
    siteLocale2 = useSiteLocale(),
    value2 =
      siteLocale2 && !hostConfig
        ? (({ path: path2, canonicalURL: canonicalURL2, siteLocale }) => {
            var value3;
            let value4 =
                canonicalURL2 ||
                PublicSiteRouting.FIRST_PARTY_URL +
                  ((url) => {
                    let { pathname, searchParams } = new URL(
                        url,
                        PublicSiteRouting.FIRST_PARTY_URL,
                      ),
                      NumberResult = Number(searchParams.get("page"));
                    return NumberResult > 1
                      ? `${pathname}?page=${NumberResult}`
                      : pathname;
                  })(path2),
              localizedUrl = buildLocalizedUrl(value4, siteLocale),
              items =
                (value3 = (0,
                SiteLocaleAndPathUtilities.removeSiteLocaleFromPath)(path2)) &&
                guidePagePatterns.some((guidePagePattern) =>
                  (function ({ route, path: path }) {
                    let items2 = splitRouteSegments(route),
                      list = splitRouteSegments(path);
                    return (
                      items2.length === list.length &&
                      items2.every(
                        (item, index) =>
                          item === list[index] ||
                          DYNAMIC_ROUTE_SEGMENT_PATTERN.test(item),
                      )
                    );
                  })({
                    route: guidePagePattern,
                    path: value3,
                  }),
                )
                  ? SiteLocaleAndPathUtilities.INDEXABLE_LOCALES.filter(
                      (item) =>
                        item === SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE,
                    )
                  : SiteLocaleAndPathUtilities.INDEXABLE_LOCALES,
              mapped = items.map((item) => (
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
                ...mapped,
                <link
                  rel="alternate"
                  hrefLang="x-default"
                  href={buildLocalizedUrl(
                    localizedUrl,
                    SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE,
                  )}
                  key="alternate-x-default"
                />,
                items.includes(siteLocale) ? null : (
                  <meta
                    name="robots"
                    content="noindex, follow"
                    key="site-locale-robots"
                  />
                ),
              ],
            };
          })({
            path: value.asPath,
            canonicalURL,
            siteLocale: siteLocale2,
          })
        : null,
    amount = hostConfig
      ? hostConfig.brand +
        " – " +
        (hostConfig.tagline ||
          _({
            id: "w5Zke5",
          }))
      : _({
          id: "dHGVsO",
        }),
    content = (showNotification ? "(*) " : "") + (title2 || amount),
    content2 = hostConfig
      ? hostConfig.hostname
        ? "https://" + hostConfig.hostname + "/"
        : `https://${hostConfig.subdomain}.${getInstanceBaseHostname()}/`
      : value2?.selfURL || "https://www.typingmind.com",
    text =
      hostConfig &&
      `${content2}api/poster?name=${encodeURIComponent(hostConfig.name)}&tagline=${encodeURIComponent(hostConfig.tagline || "Private AI Workspace")}&logo=${hostConfig.logoURL}`,
    content3 =
      overridePosterURL ||
      hostConfig?.posterURL ||
      text ||
      "https://image.social/get?url=typingmind.com",
    value5 = _({
      id: "_hh0en",
    }),
    description2 =
      hostConfig?.description ||
      (description === undefined ? value5 : description),
    href = hostConfig ? "/api/manifest" : "/manifest.json",
    logoURL = hostConfig?.logoURL;
  return (
    <NextHead.default>
      <title>{content}</title>
      <meta name="title" content={content} />
      <meta name="description" content={description2} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={content2} key="og:url" />
      <meta property="og:title" content={content} />
      <meta property="og:description" content={description2} />
      <meta property="og:image" content={content3} />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={content2} />
      <meta property="twitter:title" content={content} />
      <meta property="twitter:description" content={description2} />
      <meta property="twitter:image" content={content3} />
      <meta name="viewport" content="initial-scale=1, viewport-fit=cover" />
      {value2 ? value2.tags : null}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black" />
      <link
        rel="apple-touch-icon"
        sizes="152x152"
        href={logoURL || "/apple-icon-152x152.png"}
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={logoURL || "/apple-icon-180x180.png"}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="192x192"
        href={logoURL || "/android-icon-192x192.png"}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={logoURL || "/favicon-32x32.png"}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href={logoURL || "/favicon-96x96.png"}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={logoURL || "/favicon-16x16.png"}
      />
      <link rel="manifest" href={href} />
      <meta
        name="msapplication-TileImage"
        content={logoURL || "/ms-icon-144x144.png"}
      />
      {hostConfig?.hosted ? null : (
        <ReactJsxRuntime.Fragment>
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 440px) and (device-height: 956px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_17_Pro_Max__iPhone_16_Pro_Max_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 402px) and (device-height: 874px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_17_Pro__iPhone_17__iPhone_16_Pro_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_17_Air__iPhone_16_Plus__iPhone_15_Pro_Max__iPhone_15_Plus__iPhone_14_Pro_Max_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_16__iPhone_15_Pro__iPhone_15__iPhone_14_Pro_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_14_Plus__iPhone_13_Pro_Max__iPhone_12_Pro_Max_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_16e__iPhone_14__iPhone_13_Pro__iPhone_13__iPhone_12_Pro__iPhone_12_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_11_Pro_Max__iPhone_XS_Max_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/iPhone_11__iPhone_XR_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)"
            href="splash_screens/iPhone_8_Plus__iPhone_7_Plus__iPhone_6s_Plus__iPhone_6_Plus_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/iPhone_8__iPhone_7__iPhone_6s__iPhone_6__4.7__iPhone_SE_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/4__iPhone_SE__iPod_touch_5th_generation_and_later_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1032px) and (device-height: 1376px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/13__iPad_Pro_M4_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/12.9__iPad_Pro_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1210px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/11__iPad_Pro_M4_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/11__iPad_Pro__10.5__iPad_Pro_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 820px) and (device-height: 1180px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/10.9__iPad_Air_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/10.5__iPad_Air_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/10.2__iPad_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/9.7__iPad_Pro__7.9__iPad_mini__9.7__iPad_Air__9.7__iPad_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 744px) and (device-height: 1133px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)"
            href="splash_screens/8.3__iPad_Mini_landscape.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 440px) and (device-height: 956px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_17_Pro_Max__iPhone_16_Pro_Max_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 402px) and (device-height: 874px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_17_Pro__iPhone_17__iPhone_16_Pro_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_17_Air__iPhone_16_Plus__iPhone_15_Pro_Max__iPhone_15_Plus__iPhone_14_Pro_Max_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_16__iPhone_15_Pro__iPhone_15__iPhone_14_Pro_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_14_Plus__iPhone_13_Pro_Max__iPhone_12_Pro_Max_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_16e__iPhone_14__iPhone_13_Pro__iPhone_13__iPhone_12_Pro__iPhone_12_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_11_Pro_Max__iPhone_XS_Max_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/iPhone_11__iPhone_XR_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)"
            href="splash_screens/iPhone_8_Plus__iPhone_7_Plus__iPhone_6s_Plus__iPhone_6_Plus_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/iPhone_8__iPhone_7__iPhone_6s__iPhone_6__4.7__iPhone_SE_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/4__iPhone_SE__iPod_touch_5th_generation_and_later_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1032px) and (device-height: 1376px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/13__iPad_Pro_M4_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/12.9__iPad_Pro_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1210px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/11__iPad_Pro_M4_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/11__iPad_Pro__10.5__iPad_Pro_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 820px) and (device-height: 1180px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/10.9__iPad_Air_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/10.5__iPad_Air_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/10.2__iPad_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/9.7__iPad_Pro__7.9__iPad_mini__9.7__iPad_Air__9.7__iPad_portrait.png"
          />
          <link
            rel="apple-touch-startup-image"
            media="screen and (device-width: 744px) and (device-height: 1133px) and (-webkit-device-pixel-ratio: 2) and (orientation: portrait)"
            href="splash_screens/8.3__iPad_Mini_portrait.png"
          />
        </ReactJsxRuntime.Fragment>
      )}
      {(darkMode === null ? isDarkMode : darkMode) ? (
        <ReactJsxRuntime.Fragment>
          <meta name="msapplication-TileColor" content="#27272a" />
          <meta name="theme-color" content="#27272a" />
          <style>{`
              html {
                color-scheme: dark;
              }
            `}</style>
        </ReactJsxRuntime.Fragment>
      ) : (
        <ReactJsxRuntime.Fragment>
          <meta name="msapplication-TileColor" content="#ffffff" />
          <meta name="theme-color" content="#ffffff" />
        </ReactJsxRuntime.Fragment>
      )}
      {hostConfig?.themeSettings ? (
        <style>
          {hostConfig.themeSettings.selected !== "custom"
            ? buildPageMetadataCss(hostConfig.themeSettings.selected)
            : hostConfig.themeSettings.css}
        </style>
      ) : null}
    </NextHead.default>
  );
}
