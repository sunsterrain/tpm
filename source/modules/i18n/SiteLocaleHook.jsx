import { useLingui } from "@lingui/react";
import * as NextRouter from "next/router";
import * as React from "react";
import LocalizedRouteUtilities from "./LocalizedRouteUtilities.jsx";
import { resolveStoredLocale, syncSiteLocaleCookie } from "../LocaleCookie.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import "react/jsx-runtime";
import SpriteSheetManifest from "../data/SpriteSheetManifest.jsx";
function SiteLocaleHook() {
  let value = (0, NextRouter.useRouter)(),
    value2 = (0, SiteLocaleAndPathUtilities.getSiteLocaleFromPath)(
      value.asPath,
    ),
    [value3] = (0, SiteLocaleAndPathUtilities.removeSiteLocaleFromPath)(
      value.asPath,
    ).split(/[?#]/),
    value4 = (0, SiteLocaleAndPathUtilities.isLocalizedMarketingPath)(value3),
    { i18n } = useLingui(),
    locale = i18n.locale,
    value5 = React.useCallback(
      (text) =>
        typeof text == "string" &&
        text.startsWith("/") &&
        !text.startsWith("//")
          ? (0, SiteLocaleAndPathUtilities.getLocalizedPath)(text, value2)
          : (0, LocalizedRouteUtilities.localizeCrossSiteURL)(text, locale),
      [value2, locale],
    ),
    value6 = React.useCallback(() => {
      let matches = value2 !== SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
      value4 &&
        (matches || !resolveStoredLocale()) &&
        syncSiteLocaleCookie(value2);
    }, [value4, value2]);
  return {
    pageLocale: value2,
    isMarketingPage: value4,
    localizeHref: value5,
    rememberPageLocale: value6,
  };
}
function SpriteImage({ src, alt = "", className }) {
  let value = SpriteSheetManifest.images[src];
  if (!value)
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  let [value2, value3, value4] = value,
    { url, width, height, imageWidth, imageHeight } =
      SpriteSheetManifest.sheets[value2];
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={!alt || undefined}
      className={className}
      style={{
        backgroundImage: `url(${url})`,
        aspectRatio: `${imageWidth} / ${imageHeight}`,
        backgroundSize: `${(width / imageWidth) * 100}% ${(height / imageHeight) * 100}%`,
        backgroundPosition: `${(value3 / (width - imageWidth)) * 100}% ${(value4 / (height - imageHeight)) * 100}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
export { SiteLocaleHook };
export { SpriteImage };
