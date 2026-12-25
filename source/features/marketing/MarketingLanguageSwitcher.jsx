import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { languageSwitcherToneClasses } from "./languageSwitcherToneClasses.js";
import { dropdownAnchorClasses } from "../../shared/ui/styles/dropdownAnchorClasses.js";
import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { getLocaleFlag } from "../chat/ChatPage.jsx";
import { setLocaleCookies } from "../../i18n/LocaleCookie.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useRouter } from "next/router";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.jsx";
import {
  MarketingLanguageSwitcherButton,
  MarketingLanguageSwitcherLink,
  MarketingLanguageSwitcherPanel,
  SwitcherFlagFrame,
  SwitcherSelectedCheck,
} from "./MarketingLanguageSwitcherElements.jsx";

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
        <MarketingLanguageSwitcherButton
          data-element-id="marketing-language-switcher-button"
          aria-label={_({
            id: "yIvxGy" /* Language: {0} */,
            values: {
              0: found.nativeName,
            },
          })}
          className={joinClassNames(languageSwitcherToneClasses[tone])}
        >
          {getLocaleFlag(found.locale) ? (
            <LocaleFlag locale={found.locale} size="small" />
          ) : (
            <SmallGlobeIcon />
          )}
          <span>{found.nativeName}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-70" />
        </MarketingLanguageSwitcherButton>
        <MarketingLanguageSwitcherPanel
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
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
                  <MarketingLanguageSwitcherLink
                    data-element-id="marketing-language-switcher-link"
                    data-element-key={item.locale}
                    href={SiteLocaleAndPathUtilities.getLocalizedPath(
                      router.asPath,
                      item.locale,
                    )}
                    hrefLang={item.locale}
                    lang={item.locale}
                    aria-current={matches ? "page" : undefined}
                    weight={matches ? "medium" : undefined}
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <SwitcherFlagFrame aria-hidden="true">
                      <LocaleFlag locale={item.locale} size="small" />
                      {matches ? <SwitcherSelectedCheck /> : null}
                    </SwitcherFlagFrame>
                    <Text truncate>{item.nativeName}</Text>
                  </MarketingLanguageSwitcherLink>
                </li>
              );
            })}
          </ResponsiveGrid>
        </MarketingLanguageSwitcherPanel>
      </Popover>
    );
  }
  return null;
}
