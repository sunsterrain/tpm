import { useLingui } from "@lingui/react";
import { useRouter } from "next/router";
import { useCallback } from "react";
import LocalizedRouteUtilities from "./LocalizedRouteUtilities.jsx";
import { resolveStoredLocale, syncSiteLocaleCookie } from "../LocaleCookie.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import SpriteSheetManifest from "../data/SpriteSheetManifest.jsx";
function useSiteLocale() {
  const router = useRouter();
  const pageLocale = SiteLocaleAndPathUtilities.getSiteLocaleFromPath(
    router.asPath,
  );
  const [pathname] = SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(
    router.asPath,
  ).split(/[?#]/);
  const isMarketingPage =
    SiteLocaleAndPathUtilities.isLocalizedMarketingPath(pathname);
  const { i18n } = useLingui();
  const locale = i18n.locale;
  const localizeHref = useCallback(
    (text) =>
      typeof text == "string" && text.startsWith("/") && !text.startsWith("//")
        ? SiteLocaleAndPathUtilities.getLocalizedPath(text, pageLocale)
        : LocalizedRouteUtilities.localizeCrossSiteURL(text, locale),
    [pageLocale, locale],
  );
  const rememberPageLocale = useCallback(() => {
    const matches =
      pageLocale !== SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
    if (isMarketingPage && (matches || !resolveStoredLocale())) {
      syncSiteLocaleCookie(pageLocale);
    }
  }, [isMarketingPage, pageLocale]);
  return {
    pageLocale,
    isMarketingPage,
    localizeHref,
    rememberPageLocale,
  };
}
function SpriteImage({ src, alt = "", className }) {
  const image = SpriteSheetManifest.images[src];
  if (!image)
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  const [sheetIndex, spriteX, spriteY] = image;
  const { url, width, height, imageWidth, imageHeight } =
    SpriteSheetManifest.sheets[sheetIndex];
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
        backgroundPosition: `${(spriteX / (width - imageWidth)) * 100}% ${(spriteY / (height - imageHeight)) * 100}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
export { useSiteLocale };
export { SpriteImage };
