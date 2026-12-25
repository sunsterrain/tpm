import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import {
  languageSwitcherToneClasses,
  getLocaleFlag,
  LocaleView,
  dropdownAnchorClasses,
} from "../ChatPage.jsx";
import { setLocaleCookies } from "../LocaleCookie.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
import { useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useRouter } from "next/router";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
export function MarketingLanguageSwitcher({
  tone = "light",
  anchor = "bottom end",
  className,
}) {
  const { _ } = useLingui();
  const router = useRouter();
  const { pageLocale, isMarketingPage } = useSiteLocale();
  const found =
    SiteLocaleAndPathUtilities.SITE_LANGUAGES.find(
      (item) => item.locale === pageLocale,
    ) || SiteLocaleAndPathUtilities.SITE_LANGUAGES[0];
  if (isMarketingPage) {
    return (
      <Popover
        data-element-id="marketing-language-switcher"
        data-element-key={tone}
        className={joinClassNames("relative", className)}
      >
        <PopoverTrigger
          data-element-id="marketing-language-switcher-button"
          aria-label={_({
            id: "yIvxGy" /* Language: {0} */,
            values: {
              0: found.nativeName,
            },
          })}
          layout="row"
          padding="slim"
          rounded="md"
          gap="1.5"
          transition="colors"
          scale="sm"
          focusOutline="none"
          outlineWidth="2"
          className={joinClassNames(languageSwitcherToneClasses[tone])}
        >
          {getLocaleFlag(found.locale) ? (
            <LocaleView locale={found.locale} size="small" />
          ) : (
            <GlobeIcon className="h-4 w-4 shrink-0" />
          )}
          <span>{found.nativeName}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-70" />
        </PopoverTrigger>
        <PopoverCard
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
          rounded="xl"
          padding="2"
          placement="floating"
          layer="70"
          textSize="sm"
          quiet
          shadow="lg"
          className={joinClassNames(
            "w-[min(360px,calc(100vw-2rem))] ring-1 ring-slate-200 bg-white",
            dropdownAnchorClasses[anchor],
          )}
        >
          <ResponsiveGrid
            as="ul"
            aria-label={_({
              id: "vXIe7J" /* Language */,
            })}
            columns={2}
            gap={1}
          >
            {SiteLocaleAndPathUtilities.SITE_LANGUAGES.map((item) => {
              const matches = item.locale === pageLocale;
              return (
                <li key={item.locale}>
                  <Anchor
                    data-element-id="marketing-language-switcher-link"
                    data-element-key={item.locale}
                    href={SiteLocaleAndPathUtilities.getLocalizedPath(
                      router.asPath,
                      item.locale,
                    )}
                    hrefLang={item.locale}
                    lang={item.locale}
                    aria-current={matches ? "page" : undefined}
                    layout="row"
                    tone="slateStrong"
                    scale="sm"
                    gap="2"
                    rounded="lg"
                    px="2"
                    py="2"
                    fullWidth
                    weight={matches ? "medium" : undefined}
                    className="hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <InlineRow
                      aria-hidden="true"
                      noShrink
                      position="relative"
                      box="5"
                      justify="center"
                    >
                      <LocaleView locale={item.locale} size="small" />
                      {matches ? (
                        <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600" />
                      ) : null}
                    </InlineRow>
                    <Text truncate>{item.nativeName}</Text>
                  </Anchor>
                </li>
              );
            })}
          </ResponsiveGrid>
        </PopoverCard>
      </Popover>
    );
  }
  return null;
}
