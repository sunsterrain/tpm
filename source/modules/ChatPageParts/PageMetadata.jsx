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
      (void 0 === description ? value5 : description),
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
      {(null === darkMode ? isDarkMode : darkMode) ? (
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
          {"custom" !== hostConfig.themeSettings.selected
            ? (function (value3) {
                if (!value3 || "default" === value3) return "";
                if (["green", "purple"].includes(value3)) {
                  let text2 = "#190728",
                    text3 = "#160E1F",
                    text4 = "#373244",
                    text5 = "#8c63f7",
                    text6 = "#9067f812",
                    text7 = "rgb(126, 34, 206)",
                    text8 = "#2f2e33",
                    text9 = "#84838d",
                    text10 = "#260840",
                    text11 = "rgb(168, 85, 247)",
                    text12 = "#795bc7",
                    text13 = "#f8f6fb",
                    text14 = "#e59dfe",
                    text15 = "#5b02cd",
                    text16 = "rgba(117, 89, 197, 0.6)";
                  if ("green" === value3) {
                    text2 = "#1C2C0B";
                    text3 = "#131B09";
                    text4 = "#37402f";
                    text5 = "#7fba02";
                    text6 = "#9dfb5514";
                    text7 = "#66950A";
                    text8 = "#2f2e33";
                    text9 = "#84838d";
                    text10 = "#263B0C";
                    text11 = "rgb(101 163 13)";
                    text12 = "#6EAF41";
                    text13 = "#f8f6fb";
                    text14 = "#FBD46B";
                    text15 = "#43672D";
                    text16 = "rgba(125, 200, 69, 0.35)";
                  }
                  return `:root {
    --dark-bg-workspace: ${text2};
    --dark-bg: ${text3};
    --dark-hover: ${text4};
    --hover-overlay: ${text6};
    --border-outline: ${text7};
    --text-dark: ${text8};
    --text-light: ${text9};
    --side-bar-bg: ${text10};
    --side-bar-btn: ${text11};
    --side-bar-hover: ${text12};
    --placeholder-text: ${text13};
    --gradient-stop-1: ${text14};
    --gradient-stop-2: ${text15};
    --chat-item-bg: ${text16};
    --dark-btn-bg: rgb(24 24 27);
    --light-bg: ${text5 + "40"}
  }
    .dark body {
    background: var(--dark-bg) !important;
  }
  .custom-theme [data-element-id='workspace-bar'] {
    background: var(--side-bar-bg) !important;
  }
  .custom-theme [data-element-id='sidebar-middle-part'] {
    background: var(--dark-bg-workspace) !important;
  }
  .dark .custom-theme [data-element-id='chat-space-background'] {
    background: var(--dark-bg) !important;
  }
  .dark .custom-theme [data-element-id='chat-space-end-part'] {
    background: var(--dark-bg);
  }
  
  .dark .custom-theme [data-element-id='character-list-header'],
  .dark .custom-theme [data-element-id='sticky-agent-header-mobile'],
  .dark .custom-theme [data-element-id='chat-space-beginning-part'],
  .dark .custom-theme [data-element-id='ai-agent-editor-header'] {
    background: var(--dark-bg);
  }

  .custom-theme [data-element-id='static-category-navigation'] button:hover {
    background: var(--hover-overlay);
  }
  .dark .custom-theme [data-element-id='static-category-navigation'] button:hover {
    background: var(--dark-hover);
  }
    
  .dark .custom-theme [data-element-id='width-adjust-bar'] {
    background: var(--dark-bg);
  }
  .dark .custom-theme [data-element-id='width-adjust-bar']:hover {
    background: var(--dark-hover);
    color: white;
  }
  .custom-theme [data-element-id='user-message'] {
    background: var(--side-bar-btn);
    color: white;
  }
  .custom-theme [data-element-id='user-message']::selection {
    background: var(--dark-bg);
  }
  .custom-theme [data-element-id='ai-response'] {
    padding: 0.5rem 1rem;
    border-radius: 12px;
  }
  .custom-theme [data-element-id='response-block']:hover {
    background: var(--hover-overlay);
  }
  .dark .custom-theme [data-element-id='response-block']:hover {
    background: var(--hover-overlay);
  }
  .custom-theme [data-element-id='model-setting-button'] {
    background: radial-gradient(
      circle at 10% 20%,
      var(--gradient-stop-1) 0%,
      var(--gradient-stop-2) 72.4%
    );
    color: white;
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='model-setting-button']:focus {
    outline: none;
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='model-setting-button']:hover {
    background: radial-gradient(
      circle at 10% 20%,
      var(--gradient-stop-2) 0%,
      var(--gradient-stop-1) 72.4%
    );
  }
  .dark .custom-theme [data-element-id='model-setting-button'] {
    color: white;
  }
  .custom-theme [data-element-id='model-setting-info'] {
  }

  .custom-theme [data-element-id='current-chat-title'] {
    color: var(--text-dark);
  }
  .custom-theme [data-element-id='current-chat-info'] {
    color: var(--text-light);
  }
  .custom-theme [data-element-id='brand-icon'] {
    border-radius: 50%;
    width: 40px;
    height: 40px;
  }
  
  .custom-theme [data-element-id='brand-tagline'] {
    color: var(--text-light);
  }
  .dark .custom-theme [data-element-id='brand-tagline'] {
    color: var(--text-light);
  }
  .custom-theme [data-element-id='current-character-description'] {
  }
  .custom-theme [data-element-id='regenerate-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='regenerate-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='regenerate-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='regenerate-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='share-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='share-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='share-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='share-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme #elements-in-action-buttons [data-element-id='prompt-library-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme #elements-in-action-buttons [data-element-id='prompt-library-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme #elements-in-action-buttons [data-element-id='prompt-library-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme #elements-in-action-buttons [data-element-id='prompt-library-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='prompt-library-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='prompt-library-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='prompt-library-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='prompt-library-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='available-prompts-count'] {
    color: var(--text-light);
  }
  .dark .custom-theme [data-element-id='available-prompts-count'] {
    color: rgb(226 232 240);
  }
  .custom-theme [data-element-id='new-chat-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='new-chat-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='new-chat-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='new-chat-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='reset-chat-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='reset-chat-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='reset-chat-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='reset-chat-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='list-more-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='list-more-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='list-more-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='list-more-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }

  .custom-theme [data-element-id='more-options-button'],
  .custom-theme [data-element-id='send-button'] {
    background: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='more-options-button']:hover,
  .custom-theme [data-element-id='send-button']:hover {
    background: var(--border-outline);
  }
  .custom-theme [data-element-id='more-options-button'] {
    border-color: var(--border-outline);
  }
  .custom-theme [data-element-id='select-character-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='select-character-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='select-character-button']:hover {
    background: var(--side-bar-btn);
    color: white;
  }
  .dark .custom-theme [data-element-id='select-character-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
    transition: background 0.5s ease;
  }
  .custom-theme [data-element-id='available-characters-count'] {
    color: var(--text-light);
  }
  .dark .custom-theme [data-element-id='available-characters-count'] {
    color: rgb(226 232 240);
  }
  .custom-theme [data-element-id='document-type'] {
    color: var(--text-light);
  }
  .custom-theme [data-element-id='user-profile-button'] {
  }
  .custom-theme [data-element-id='user-profile-image'] {
  }
  .custom-theme [data-element-id='model-setting-button-main'] {
  }
  .custom-theme [data-element-id='temperature-info'] {
  }
  .custom-theme [data-element-id='plugins-button'] {
  }
  .custom-theme [data-element-id='plugins-info-button'] {
  }
  .custom-theme [data-element-id='plugins-switch-enabled'] {
    background: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='plugins-switch-enabled']:focus {
    outline: none;
    box-shadow: 0 0 0 2px white, 0 0 0 4px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='plugins-switch-disabled']:focus {
    box-shadow: 0 0 0 2px white, 0 0 0 4px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='side-bar-background'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='sidebar-beginning-part'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='new-chat-button-in-side-bar'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  
  .custom-theme [data-element-id='settings-button'],
  .custom-theme [data-element-id='nav-user-profile-button'] {
    background: transparent;
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='settings-button']:hover,
  .custom-theme [data-element-id='nav-user-profile-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='settings-button'] *,
  .custom-theme [data-element-id='nav-user-profile-button'] * {
    color: white;
  }
  .custom-theme [data-element-id='selected-chat-item'] {
    background: var(--chat-item-bg);
  }

  .custom-theme [data-element-id='side-bar-footer'] {
    background: var(--chat-item-bg);
  }
  .custom-theme [data-element-id='search-chats-bar'] {
    background: var(--dark-bg-workspace);
    border: solid 0.5px transparent;
  }
  .custom-theme [data-element-id='search-chats-bar']::placeholder {
    color: var(--placeholder-text);
    font-size: 14px;
  }
  .custom-theme [data-element-id='search-chats-bar']:focus {
    outline: none;
    border: solid 0.5px var(--placeholder-text);
    box-shadow: 0 0 0 1px var(--placeholder-text);
  }
  .custom-theme [data-element-id='select-chats-symbol'],
  .custom-theme [data-element-id='create-new-folder'],
  .custom-theme [data-element-id='tag-search-button'] {
    color: var(--placeholder-text);
  }
  .dark .custom-theme [data-element-id='select-chats-symbol'],
  .dark .custom-theme [data-element-id='create-new-folder'],
  .dark .custom-theme [data-element-id='tag-search-button'] {
    color: var(--placeholder-text);
  }
  .custom-theme [data-element-id='select-chats-button'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='select-chats-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='select-chats-button'] * {
    color: white;
  }
  .custom-theme [data-element-id='language-button'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='language-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='dark-mode-button'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='dark-mode-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='sound-mode-button'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='sound-mode-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='cloud-button'] {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='cloud-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='login-button'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='login-button']:hover {
    background: var(--side-bar-hover);
  }
  .custom-theme [data-element-id='login-button'] * {
    color: white;
  }
  .custom-theme [data-element-id='replace-only-button'] {
  }
  .custom-theme [data-element-id='cancel-edit-message-button'] {
  }
  .custom-theme [data-element-id='clear-context-button']:hover {
    background: white;
    color: var(--dark-hover);
    border: solid 1px var(--dark-hover);
  }
  .custom-theme [data-element-id='clear-context-button'] {
    background: white;
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='clear-context-button'] {
    background: var(--dark-btn-bg);
    color: var(--side-bar-btn);
    border: solid 1px var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='clear-context-button']:hover {
    background: var(--side-bar-btn);
    color: white;
    border: solid 1px var(--side-bar-btn);
  }
  .custom-theme [data-element-id='pop-up-modal'] {
  }
  .custom-theme [data-element-id='prompt-library-modal-title'] {
    color: var(--side-bar-bg);
  }
  .dark .custom-theme [data-element-id='prompt-library-modal-title'] {
    color: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='prompt-library-modal-description'] {
  }
  .custom-theme [data-element-id='prompt-library-tabs'] {
  }
  .custom-theme [data-element-id='prompt-library-tabs'].selected {
    color: var(--side-bar-btn);
    border-bottom: 2px solid var(--side-bar-btn);
  }
  .dark .custom-theme [data-element-id='prompt-library-tabs'].selected {
    color: var(--side-bar-btn);
    border-bottom: solid var(--side-bar-btn);
  }
  .custom-theme [data-element-id='prompt-library-num-prompts'].selected {
    background: var(--light-bg);
    color: var(--side-bar-btn);
  }

  .custom-theme [data-element-id='static-category-navigation'] button[aria-current='true'] {
    background: var(--light-bg);
  }
  .dark .custom-theme [data-element-id='static-category-navigation'] button[aria-current='true'] {
    background: var(--light-bg);
    color: var(--side-bar-btn);
  }


  .custom-theme [data-element-id='search-your-prompts'] {
  }
  .custom-theme [data-element-id='search-your-prompts']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='search-your-prompts']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='add-prompt-button'] {
    color: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='add-new-prompt-title'] {
  }
  .custom-theme [data-element-id='add-new-prompt-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }

  .dark .custom-theme [data-element-id='search-chats-bar']:focus,
  .dark .custom-theme [data-element-id='add-new-prompt-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='add-new-prompt-description-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='add-new-prompt-description-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='add-new-prompt-tags-input'] input:focus {
    border-color: var(--border-outline) !important;
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='add-new-prompt-tags-input'] input:focus {
    border-color: var(--border-outline) !important;
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='add-new-prompt-title-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='add-new-prompt-title-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='add-new-prompt-button'] {
    background: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='add-new-prompt-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='prompt-library-one-prompt-block'] {
  }
  .custom-theme [data-element-id='prompt-library-use-button'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='prompt-library-use-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='close-modal-button'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='close-modal-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='update-prompt-button'] {
    background: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='update-prompt-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='select-characters-modal-title'] {
    color: var(--side-bar-bg);
  }
  .dark .custom-theme [data-element-id='select-characters-modal-title'] {
    color: var(--side-bar-btn);
  }
  .custom-theme [data-element-id='ai-characters'].selected {
    background: var(--light-bg);
    border: solid var(--side-bar-bg);
    color: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='ai-characters'].selected:hover {
    background: var(--light-bg);
  }
  .dark .custom-theme [data-element-id='ai-characters'].selected {
    background: var(--light-bg);
    border: solid var(--side-bar-btn);
    color: white;
  }
  .dark .custom-theme [data-element-id='ai-characters'].selected:hover {
    background: var(--light-bg);
  }
 .custom-theme [data-element-id='sort-characters']:focus,
  .custom-theme [data-element-id='search-characters']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='sort-characters']:focus,
  .dark .custom-theme [data-element-id='search-characters']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='create-chatacter'] {
    background: var(--side-bar-btn);
    transition: background 0.2s ease;
  }
  .custom-theme [data-element-id='create-chatacter']:hover {
    background: var(--side-bar-bg);
  }

  .custom-theme [data-element-id='one-ai-character-block'] {
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='one-ai-character-block']:hover {
    box-shadow: 0 0 0 3px var(--light-bg);
  }
  .custom-theme [data-element-id='add-ai-character'] {
    color: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='add-ai-character']:hover {
    color: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='profile-setting-save-button'] {
    background: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='profile-setting-save-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='ai-characters-title-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='ai-characters-title-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='ai-characters-description-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='ai-characters-description-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='ai-characters-pictureurl-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='ai-characters-pictureurl-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='ai-characters-system-instruction-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='ai-characters-system-instruction-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='ai-characters-welcome-message-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .dark .custom-theme [data-element-id='ai-characters-welcome-message-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='ai-characters-add-training-examples'] {
    color: var(--side-bar-btn);
  }
  .custom theme [data-element-id='one-training-example-block'] textarea:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='save-ai-character-button'] {
    background: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='save-ai-character-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='profile-setting-image-url']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='profile-setting-information-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='profile-setting-save-button'] {
    background: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='profile-setting-save-button']:hover {
    background: var(--side-bar-bg);
  }

  .custom-theme [data-element-id='context-limit-select']:focus,
  .custom-theme [data-element-id='model-select']:focus,
  .custom-theme [data-element-id='new-system-instruction']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='save-model-settings-button'] {
    background: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='save-model-settings-button']:hover {
    background: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='create-new-plugin-button'] {
    color: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='create-new-plugin-button']:hover {
    color: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='import-plugin-button'] {
    color: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='import-plugin-button']:hover {
    color: var(--side-bar-bg);
  }
  .dark .custom-theme [data-element-id='create-new-plugin-button']:hover {
    color: var(--chat-item-bg);
  }
  .dark .custom-theme [data-element-id='import-plugin-button']:hover {
    color: var(--chat-item-bg);
  }
  .custom-theme [data-element-id='plugin-item-setting-tab'].selected {
    color: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='plugin-item-setting-tab'].selected:hover {
    color: var(--side-bar-bg);
  }
  .dark .custom-theme [data-element-id='plugin-item-setting-tab'].selected {
    color: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .dark .custom-theme [data-element-id='plugin-item-setting-tab'].selected:hover {
    color: var(--side-bar-bg);
  }
  .custom-theme [data-element-id='plugin-url-input']:focus {
    border-color: var(--border-outline) !important;
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }
  .custom-theme [data-element-id='continue-import-plugin-button'] {
    background: var(--side-bar-btn);
    transition: all 0.2s ease-in-out;
  }
  .custom-theme [data-element-id='continue-import-plugin-button']:hover {
    background: var(--side-bar-bg);
  }

  .custom-theme [data-element-id='chat-folder'] textarea {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline);
  }

  .custom-theme [data-element-id='change-character-button']:hover,  
  .custom-theme [data-element-id='reset-character-button']:hover,  
  .custom-theme [data-element-id='voice-input-button']:hover,  
  .custom-theme [data-element-id='upload-document-button']:hover,  
  .custom-theme [data-element-id='search-shortcut-button']:hover,
  .custom-theme [data-element-id='mention-agent-button']:hover,
  .custom-theme [data-element-id='prompt-library-small-button']:hover,
  .custom-theme [data-element-id='output-settings-button']:hover {
    background: transparent;
    color: var(--dark-hover);
  }

  .custom-theme [data-element-id='change-character-button'],
  .custom-theme [data-element-id='reset-character-button'],
  .custom-theme [data-element-id='voice-input-button'],
  .custom-theme [data-element-id='upload-document-button'],
  .custom-theme [data-element-id='search-shortcut-button'],
  .custom-theme [data-element-id='mention-agent-button'],
  .custom-theme [data-element-id='prompt-library-small-button'],
  .custom-theme [data-element-id='output-settings-button'] {
    background: transparent;
    color: var(--side-bar-btn);
    transition: background 0.5s ease;
  }


  .dark .custom-theme [data-element-id='voice-input-button']:hover,
  .dark .custom-theme [data-element-id='upload-document-button']:hover,
  .dark .custom-theme [data-element-id='search-shortcut-button']:hover,
  .dark .custom-theme [data-element-id='mention-agent-button']:hover,
  .dark .custom-theme [data-element-id='prompt-library-small-button']:hover,
  .dark .custom-theme [data-element-id='output-settings-button']:hover {
    background: var(--side-bar-btn);
    color: white;
  }
 
 .dark .custom-theme [data-element-id='change-character-button']:hover,  
 .dark .custom-theme [data-element-id='reset-character-button']:hover {
color: var(--side-bar-btn);
}

  .dark .custom-theme [data-element-id='voice-input-button'],
  .dark .custom-theme [data-element-id='upload-document-button'],
  .dark .custom-theme [data-element-id='search-shortcut-button'],
  .dark .custom-theme [data-element-id='mention-agent-button'],
  .dark .custom-theme [data-element-id='prompt-library-small-button'],
  .dark .custom-theme [data-element-id='output-settings-button'] {
    background: transparent;
    color: var(--side-bar-btn);
    transition: background 0.2s ease;
  }

.custom-theme [data-element-id='search-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline); 
}

.dark .custom-theme [data-element-id='search-input']:focus {
    border-color: var(--border-outline);
    box-shadow: 0 0 0 1.6px var(--border-outline); 
}
.custom-theme [data-element-id='search-action-open-ai-characters']:hover,
.custom-theme [data-element-id='search-action-open-prompt-library']:hover,
.custom-theme [data-element-id='search-action-switch-chat-model']:hover {
    background: var(--hover-overlay); 
}

.custom-theme [data-element-id='edit-title-button']:hover,
.custom-theme [data-element-id='chat-item-tags-menu-item']:hover,
.custom-theme [data-element-id='move-to-folder-button']:hover,
.custom-theme [data-element-id='archive-chat-button']:hover,
.custom-theme [data-element-id='export-chat-button']:hover {
    background: var(--hover-overlay); 
}
  `;
                }
                if ("citrus-sunset" === value3)
                  return `:root {
        --light-bg: #f2f2fc;
        --border-color: #d1d5db;
        --main-accent-color: #ed6126;
        --main-accent-hover-color: #c95323;
        --light-accent-color: #ff9750;
        --positive-color: #d9f99d;
        --strong-text-color: #1a2e05;
        --highlight-color: #84cc16;
        --background-darker: #2d2d3c;
        --secondary-bg-color: #f5f7fd;
        --tertiary-bg-color: #3e3e53;
        --dark-hover-color: #14142c;
        --contrast-high-color: #ffad68;
        --contrast-med-color: #945632;
        --contrast-light-color: #a36d56;
        --light-text-color: #a1999d;
        --active-element-color: #5e6774;
        --active-element-hover-color: #fcd9bc;
        --message-background-color: #fc9243;
        --ai-response-color: #d9d9f5;
        --highlight-responsive-color: #293341;
        --bright-highlight-bg-color: #fee7db;
        --pale-highlight-color: #d1d1f4;
        --dark-accent-color: #51516d;
        --positive-accent-color: #a3e635;
        --deep-neutral-color: #3b4451;
        --mid-tone-neutral-color: #484f5c;
        --dark-tone-neutral-color: #2c333f;
        --warm-accent-color: #ee8e50;
        --deep-subdued-color: #323b49;
        --vibrant-accent-color: #bef264;
        --soft-focus-color: #3c3c51;
        --deep-accent-color: #5b21b6;
        --extra-dark-accent-color: #18183d;
        --soft-accent-color: #c4b5fd;
        --vibrant-accent-1-color: #7c3aed;
        --vibrant-accent-2-color: #65a30d;
        --light-neutral-color: #f5f3ff;
        --subdued-accent-color: #333c49;
      }
      body {
        background: var(--light-bg) !important;
      }
      .custom-theme [data-element-id='chat-space-end-part'] {
        background: var(--light-bg);
      }
      .custom-theme [data-element-id='user-profile-button'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .dark body {
        background: var(--background-darker) !important;
      }
      .custom-theme [data-element-id='chat-space-beginning-part'] {
        background: var(--secondary-bg-color);
        box-shadow: var(--pale-highlight-color) 0px 1px 2px 0px;
      }
      .dark .custom-theme [data-element-id='chat-space-beginning-part'] {
        box-shadow: var(--dark-accent-color) 0px 1px 2px 0px;
      }
      
      .dark .custom-theme [data-element-id='chat-space-beginning-part'] {
        background: var(--tertiary-bg-color);
      }
      .dark .custom-theme [data-element-id='chat-space-end-part'] {
        background: var(--background-darker);
      }
      .custom-theme [data-element-id='user-profile-image-container'] {
        background: transparent;
      }
      .custom-theme [data-element-id='user-profile-symbol'] {
        fill: var(--light-accent-color);
      }
      .custom-theme [data-element-id='model-setting-button-main'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .custom-theme [data-element-id='plugins-button'] {
        background: white;
        border-radius: 20px;
        border: none;
      }
      .dark .custom-theme [data-element-id='user-profile-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='user-profile-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='model-setting-button-main'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='model-setting-button-main']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button-checkbox-container'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-info-button'] {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-button-checkbox-container']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='plugins-info-button']:hover {
        background: var(--dark-hover-color);
      }
      .dark .custom-theme [data-element-id='output-setting-options-container'] select {
        background: var(--background-darker);
      }
      
      .dark .custom-theme [data-element-id='output-setting-options-container'] label {
        background: var(--contrast-high-color) !important;
        color: var(--contrast-med-color) !important;
      }
      
      .custom-theme [data-element-id='plugins-button-checkbox-container'] {
        background: white;
        border-radius: 20px 0 0 20px;
        border: none;
      }
      .custom-theme [data-element-id='plugins-info-button'] {
        background: white;
        border-radius: 0 20px 20px 0;
        border: none;
      }
      .custom-theme [data-element-id='plugins-switch-enabled'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='select-character-button'] {
        background: var(--positive-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='select-character-button']:hover {
        background: var(--positive-accent-color);
      }
      .custom-theme [data-element-id='select-character-button'] * {
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='prompt-library-button'] {
        background: var(--main-accent-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='prompt-library-button']:hover {
        background: var(--main-accent-hover-color);
      }
      .custom-theme [data-element-id='prompt-library-button'] * {
        color: white !important;
      }
      .custom-theme [data-element-id='user-profile-title'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='user-profile-description'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='model-name'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='temperature-info'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='plugins-title'] {
        color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='plugins-description'] {
        color: var(--light-text-color);
      }
      .custom-theme [data-element-id='plugins-button']:hover [data-element-id='plugins-sandbox-symbol'] {
        color: var(--highlight-color) !important;
      }
      .custom-theme [data-element-id='brand-name'] {
        color: black;
        font-weight: 800;
        font-size: 20px;
      }
      .custom-theme [data-element-id='brand-icon'] {
        display: none;
      }
      .custom-theme [data-element-id='brand-tagline'] {
        font-size: 15px;
      }
      
      .custom-theme [data-element-id='chat-input-textbox-container'] {
        border-radius: 30px;
        background: white;
        overflow: hidden;
      }
      .custom-theme [data-element-id='search-shortcut-button'] {
        border: none;
        border-right: solid 1px var(--border-color);
        border-radius: 0;
        color: var(--strong-text-color);
      }
      
      .dark .custom-theme [data-element-id='search-shortcut-button'] * {
        color: var(--border-color) !important;
      }
      
      .custom-theme [data-element-id='search-shortcut-button'] * {
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='search-shortcut-button']:hover {
        border-right: solid 1px var(--highlight-color);
      }
      .dark .custom-theme [data-element-id='search-shortcut-button']:hover {
        border-right: solid 1px var(--highlight-color);
      }
      .custom-theme [data-element-id='search-shortcut-button']:hover * {
        color: var(--highlight-color) !important;
      }
      .custom-theme [data-element-id='chat-input-textbox'] {
        border-radius: 30px;
        background: white;
        border: solid 2px var(--light-bg);
      }
      
      .dark .custom-theme [data-element-id='chat-input-textbox'] {
        border: solid 2px var(--background-darker);
      }
      .dark .custom-theme [data-element-id='chat-input-textbox']:focus {
        border: solid 2px var(--light-accent-color);
        outline: none;
        box-shadow: none;
      }
      .custom-theme [data-element-id='chat-input-textbox']:focus {
        border: solid 2px var(--light-accent-color);
        outline: none;
        box-shadow: none;
      }
      
      .custom-theme [data-element-id='output-settings-button'],
      .custom-theme [data-element-id='prompt-library-small-button'] * {
        color: var(--main-accent-color) !important;
      }
      .custom-theme [data-element-id='output-settings-button-clicked'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='output-language-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-language-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-tone-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-tone-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-writing-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-writing-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      .custom-theme [data-element-id='output-format-setting-title'] {
        background: var(--bright-highlight-bg-color);
        color: var(--contrast-light-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='output-format-setting-options']:focus {
        box-shadow: 0 0 0 2px var(--contrast-light-color);
      }
      
      .custom-theme [data-element-id='voice-input-button'] {
        margin-left: 4px;
      }
      
      .custom-theme [data-element-id='voice-input-button'],
      .custom-theme [data-element-id='upload-document-button'] {
        background: var(--contrast-high-color);
        color: var(--contrast-med-color);
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      }
      .custom-theme [data-element-id='voice-input-button']:hover,
      .custom-theme [data-element-id='upload-document-button']:hover {
        background: var(--active-element-hover-color);
      }
      .dark .custom-theme [data-element-id='voice-input-button'],
      .dark .custom-theme [data-element-id='upload-document-button'] {
        background: var(--contrast-high-color);
        color: var(--contrast-med-color);
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      }
      .dark .custom-theme [data-element-id='voice-input-button']:hover,
      .dark .custom-theme [data-element-id='upload-document-button']:hover {
        background: var(--active-element-hover-color);
      }
      
      .custom-theme [data-element-id='send-button'] {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='send-button']:hover {
        background: var(--main-accent-hover-color);
      }
      
      .custom-theme [data-element-id='sidebar-beginning-part'] {
        background: var(--active-element-color);
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar'] {
        background: var(--light-accent-color);
        border-radius: 20px;
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar'] * {
        color: white !important;
      }
      .custom-theme [data-element-id='new-chat-button-in-side-bar']:hover {
        background: var(--main-accent-color);
      }
      .custom-theme [data-element-id='side-bar-background'] {
        background: var(--active-element-color);
      }
      .custom-theme [data-element-id='sidebar-middle-part'] {
        border-top-left-radius: 20px;
        border-top-right-radius: 23px;
        padding-top: 18px;
        background: linear-gradient(
          to top,
          var(--deep-neutral-color) 0%,
          var(--mid-tone-neutral-color) 100%
        );
      }
      .custom-theme [data-element-id='sidebar-middle-part'] > div {
        margin-left: 10px;
        margin-right: 10px;
      }
      .custom-theme [data-element-id='side-bar-footer'] {
        background: var(--dark-tone-neutral-color);
      }
      .custom-theme [data-element-id='settings-button'] {
        border-radius: 100%;
        aspect-ratio: 1/1;
        width: 2.6rem;
      }
      .custom-theme [data-element-id='settings-button']:hover * {
        color: var(--main-accent-color) !important;
      }
      .custom-theme [data-element-id='settings-button'] * {
        color: var(--warm-accent-color) !important;
      }
      .custom-theme [data-element-id='search-chats-bar'] {
        background: var(--deep-subdued-color);
        border-radius: 20px;
        padding-left: 15px;
        padding-right: 15px;
      }
      .custom-theme [data-element-id='search-chats-bar']:focus {
        box-shadow: 0 0 0 1px var(--contrast-light-color);
        outline: none;
        border-color: var(--contrast-light-color);
      }
      .custom-theme [data-element-id='create-new-folder'],
      .custom-theme [data-element-id='select-chats-symbol'],
      .custom-theme [data-element-id='tag-search-button'] {
        color: var(--vibrant-accent-color);
      }
      .custom-theme [data-element-id='create-new-folder']:hover,
      .custom-theme [data-element-id='select-chats-symbol']:hover,
      .custom-theme [data-element-id='tag-search-button']:hover {
        color: var(--positive-accent-color);
      }
      .dark .custom-theme [data-element-id='create-new-folder'],
      .dark .custom-theme [data-element-id='select-chats-symbol'],
      .dark .custom-theme [data-element-id='tag-search-button'] {
        color: var(--vibrant-accent-color);
      }
      .dark .custom-theme [data-element-id='create-new-folder']:hover,
      .dark .custom-theme [data-element-id='select-chats-symbol'],
      .dark .custom-theme [data-element-id='tag-search-button'] {
        color: var(--positive-accent-color);
      }
      
      .custom-theme [data-element-id='select-chats-button'] {
        background: var(--vibrant-accent-color);
        color: var(--strong-text-color) !important;
      }
      .custom-theme [data-element-id='select-chats-button']:hover {
        background: var(--positive-accent-color);
      }
      .custom-theme [data-element-id='select-chats-button'] * {
        color: var(--strong-text-color) !important;
      }
      
      .custom-theme [data-element-id='chat-folder']:hover * {
        color: var(--light-accent-color) !important;
      }
      .custom-theme [data-element-id='chat-folder']:hover {
        background: transparent;
      }
      .custom-theme [data-element-id='chat-folder']:focus-within {
        background: transparent;
      }
      .custom-theme [data-element-id='chat-folder']:focus-within * {
        color: var(--light-accent-color) !important;
      }
      .custom-theme [data-element-id='chat-folder'] textarea {
        color: var(--light-accent-color);
        box-shadow: 0 0 0 1.6px var(--border-outline);
      }
      
      .custom-theme [data-element-id='selected-chat-item'] {
        border-radius: 15px;
        background: var(--highlight-responsive-color);
      }
      .custom-theme [data-element-id='custom-chat-item']:hover {
        border-radius: 15px;
        background: var(--subdued-accent-color);
      }
      .custom-theme [data-element-id='user-message'] {
        background: var(--message-background-color);
        border-top-left-radius: 0;
        padding: 0.5rem 1rem;
      }
      .custom-theme [data-element-id='ai-response'] {
        border-radius: 1rem;
        border-top-left-radius: 0;
        padding: 0.5rem 1rem;
      }
     
      .dark .custom-theme [data-element-id='in-message-play-button'] {
        background: var(--extra-dark-accent-color);
      }
      .dark .custom-theme [data-element-id='in-message-play-button'] * {
        color: var(--light-neutral-color) !important;
      }
      .custom-theme [data-element-id='chat-avatar-container'] {
        border-radius: 100%;
        overflow: hidden;
      }
      .custom-theme [data-element-id='response-block']:hover {
        background: var(--secondary-bg-color);
      }
      .dark .custom-theme [data-element-id='response-block']:hover {
        background: var(--soft-focus-color);
      }
      .dark .custom-theme [data-element-id='response-block'].is-pinned:hover {
        background: var(--soft-focus-color);
      }
      .custom-theme [data-element-id='chat-input-textbox-container'].editing {
        padding: 20px;
        border-radius: 10px;
      }
      .dark .custom-theme [data-element-id='chat-input-textbox-container'].editing {
        background: var(--soft-focus-color);
      }
      .custom-theme [data-element-id='edit-message-label'] {
        background: var(--vibrant-accent-1-color);
      }
      .custom-theme [data-element-id='replace-only-button'] {
        background: var(--vibrant-accent-2-color);
      }
      .custom-theme [data-element-id='replace-only-button']:hover {
        background: var(--highlight-color);
      }
      .custom-theme [data-element-id='response-block'].is-pinned {
        background: transparent;
      }
      .custom-theme [data-element-id='response-block'].is-pinned:hover {
        background: var(--secondary-bg-color);
      }
      .custom-theme [data-element-id='push-pin-symbol'] {
        left: 56px;
        top: 7px;
        width: 15px;
        transform: scaleX(-1);
        color: var(--extra-dark-accent-color);
      }
      .dark .custom-theme [data-element-id='push-pin-symbol'] {
        color: var(--extra-dark-accent-color);
      }
      .custom-theme [data-element-id='pin-message-button'] {
        transform: scaleX(-1);
      }
      .custom-theme [data-element-id='pin-message-button']:hover {
        color: var(--message-background-color);
      }
      .custom-theme [data-element-id='regenerate-message-button']:hover,
      .custom-theme [data-element-id='edit-message-button']:hover {
        color: var(--message-background-color);
      }
      .custom-theme [data-element-id='play-message-button']:hover {
        color: var(--message-background-color);
      }
      
      .custom-theme #elements-in-action-buttons > button {
        border-radius: 20px !important;
        background: var(--soft-accent-color) !important;
        box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px !important;
      }
      .custom-theme #elements-in-action-buttons > button * {
        color: var(--deep-accent-color) !important;
      }
      .dark [data-element-id='clear-context-divider']:hover {
        background: var(--soft-focus-color) !important;
      }
      
      .custom-theme [data-element-id='input-row'] {
        align-items: center;
      }
      
      .custom-theme [data-element-id='width-adjust-bar'] {
        background: var(--light-bg);
      }
      .custom-theme [data-element-id='width-adjust-bar']:hover {
        background: var(--pale-highlight-color);
      }
  `;
              })(hostConfig.themeSettings.selected)
            : hostConfig.themeSettings.css}
        </style>
      ) : null}
    </NextHead.default>
  );
}
