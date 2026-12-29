import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { languageSwitcherToneClasses } from "./languageSwitcherToneClasses.ts";
import { dropdownAnchorClasses } from "./ui/dropdownAnchorClasses.ts";
import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";
import { getLocaleFlag } from "../../i18n/localeFlags.tsx";
import { setLocaleCookies } from "../../i18n/LocaleCookie.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { useLingui } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useRouter } from "next/router";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import type { PopoverCardProps } from "../../shared/ui/PopoverCard.tsx";
import type { PopoverTriggerProps } from "../../shared/ui/PopoverTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function MarketingLanguageSwitcherButton(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      layout="row"
      padding="slim"
      rounded="md"
      gap="1.5"
      transition="colors"
      scale="sm"
      focusOutline="none"
      outlineWidth="2"
      {...props}
    />
  );
}

function MarketingLanguageSwitcherPanel(props: PopoverCardProps) {
  return (
    <PopoverCard
      rounded="xl"
      padding="2"
      placement="floating"
      layer="70"
      textSize="sm"
      quiet
      shadow="lg"
      {...props}
    />
  );
}

function MarketingLanguageSwitcherLink(props: TextProps) {
  return (
    <Anchor
      layout="row"
      tone="slateStrong"
      scale="sm"
      gap="2"
      rounded="lg"
      px="2"
      py="2"
      fullWidth
      className="hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      {...props}
    />
  );
}

function SwitcherFlagFrame(props: TextProps) {
  return <InlineRow noShrink position="relative" box="5" justify="center" {...props} />;
}

function SwitcherSelectedCheck(props: ComponentProps<typeof CheckCircleFilledIcon>) {
  return (
    <CheckCircleFilledIcon
      className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600"
      {...props}
    />
  );
}

interface MarketingLanguageSwitcherProps {
  tone?: "dark" | "light";
  anchor?: string;
  className?: string;
}

export function MarketingLanguageSwitcher({
  tone = "light",
  anchor = "bottom end",
  className,
}: MarketingLanguageSwitcherProps) {
  const { _ } = useLingui();
  const router = useRouter();
  const { pageLocale, isMarketingPage } = useSiteLocale();
  const currentLanguage =
    SiteLocaleAndPathUtilities.SITE_LANGUAGES.find((item) => item.locale === pageLocale) ||
    SiteLocaleAndPathUtilities.SITE_LANGUAGES[0];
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
              0: currentLanguage.nativeName,
            },
          })}
          className={languageSwitcherToneClasses[tone]}
        >
          {getLocaleFlag(currentLanguage.locale) ? (
            <LocaleFlag locale={currentLanguage.locale} size="small" />
          ) : (
            <SmallGlobeIcon />
          )}
          <span>{currentLanguage.nativeName}</span>
          <ChevronDownIcon size="3" noShrink fade="70" />
        </MarketingLanguageSwitcherButton>
        <MarketingLanguageSwitcherPanel
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
          ring="1"
          w="min(360px,calc(100vw-2rem))"
          className={joinClassNames("ring-slate-200 bg-white", dropdownAnchorClasses[anchor])}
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
              const isCurrentLocale = item.locale === pageLocale;
              return (
                <li key={item.locale}>
                  <MarketingLanguageSwitcherLink
                    data-element-id="marketing-language-switcher-link"
                    data-element-key={item.locale}
                    href={SiteLocaleAndPathUtilities.getLocalizedPath(router.asPath, item.locale)}
                    hrefLang={item.locale}
                    lang={item.locale}
                    aria-current={isCurrentLocale ? "page" : undefined}
                    weight={isCurrentLocale ? "medium" : undefined}
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <SwitcherFlagFrame aria-hidden="true">
                      <LocaleFlag locale={item.locale} size="small" />
                      {isCurrentLocale ? <SwitcherSelectedCheck /> : null}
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
