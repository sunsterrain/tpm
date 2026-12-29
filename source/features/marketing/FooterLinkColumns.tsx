import type { ComponentProps, MouseEvent } from "react";

import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";

import { Trans, useLingui } from "@lingui/react";

import { socialLinks } from "./socialLinks.ts";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { COMPLIANCE_BADGES } from "../../shared/constants/ApplicationConstants.ts";

import { StarIcon } from "../../shared/icons/libraryIcons.ts";
import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.ts";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";
import { PageFooterLink } from "./PageFooterLink.tsx";
import { footerProductLinks } from "./footerProductLinks.tsx";
import { footerCompanyLinks } from "./footerCompanyLinks.ts";
import { footerBlogLinks } from "./footerBlogLinks.ts";
import { footerLegalLinks } from "./footerLegalLinks.ts";
import { teamExamples } from "./teamExamples.tsx";
import { industryExamples } from "./industryExamples.tsx";
import { footerCaseStudyLinks } from "./footerCaseStudyLinks.ts";
import { footerToolLinks } from "./footerToolLinks.ts";
import { guideLinks } from "./guideLinks.ts";
import { MarketingLanguageSwitcher } from "./MarketingLanguageSwitcher.tsx";
import { currentYear } from "./currentYear.ts";

import { PingRing } from "../../shared/ui/text/PingRing.tsx";

interface FooterLinkColumnsProps {
  localizeHref: (text: string) => void;
  rememberPageLocale: (event: MouseEvent<any>) => void;
}

export function FooterLinkColumns({ localizeHref, rememberPageLocale }: FooterLinkColumnsProps) {
  const { _: translate, i18n } = useLingui();
  return (
    <footer className="bg-neutral-900 text-white pt-10 pb-10 sm:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-5 gap-8">
          <div className="flex flex-col col-span-1 gap-6">
            <div className="flex flex-col gap-2">
              <FooterWordmark>
                <div className="h-10 w-10 shrink-0 rounded-xl overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/logo.png"
                    alt="TypingMind"
                    className="h-10 w-10 shrink-0"
                  />
                </div>
                <span>
                  Typing<span className="text-blue-500">Mind</span>
                </span>
              </FooterWordmark>
              <p className="text-start text-gray-300 text-sm">
                <Trans id="Your personal AI workspace" />
              </p>
            </div>
            <ul className="flex items-center relative z-10 flex-row">
              {socialLinks.map((socialLink) => (
                <li className="-ms-2" key={socialLink.name}>
                  <a
                    className="text-gray-400 block transition-all hover:text-blue-500 p-2"
                    data-element-id="page-footer-social-link"
                    data-element-key={socialLink.link}
                    href={socialLink.link}
                    target="_blank"
                  >
                    <socialLink.icon className="h-5 w-5" />
                  </a>
                  <ScreenReaderText>{socialLink.name}</ScreenReaderText>
                </li>
              ))}
            </ul>
            <ul className="flex items-center gap-2">
              {COMPLIANCE_BADGES.map((item) => (
                <li className="h-14 w-14 aspect-square" key={item.name}>
                  <SpriteImage
                    className="block h-14 w-14 aspect-square shrink-0"
                    alt={item.name}
                    src={item.link}
                  />
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-4">
              <li>
                <span className="flex items-center justify-start text-yellow-400">
                  {[...[, , , , ,].keys()].map((item) => (
                    <StarIcon className="h-4 w-4 shrink-0" key={item} />
                  ))}
                </span>
              </li>
              {REVIEW_SITE_BADGES.map(({ name, stars, smallLogo }) => (
                <li className="flex items-center gap-2 text-sm cursor-default" key={name}>
                  <span className="block w-5 shrink-0">
                    <FullSizeSprite src={smallLogo} />
                  </span>
                  <p>
                    <Trans
                      id="{stars} on {name}"
                      values={{
                        stars,
                        name,
                      }}
                    />
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="gap-4 lg:grid-cols-4 sm:grid-cols-2 col-span-3 xl:col-span-4 columns-2 sm:grid">
            {PageFooterLink({
              name: translate("Products"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerProductLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("About"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerCompanyLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Resources"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerBlogLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Legal & Security"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerLegalLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Use cases"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: [...teamExamples, ...industryExamples],
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Customer stories"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerCaseStudyLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Free tools"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerToolLinks,
            })}
            <br className="block sm:hidden" />
            {PageFooterLink({
              name: translate("Guide"),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: guideLinks,
            })}
          </div>
        </div>
        <CopyrightAllRigColumn>
          <MarketingLanguageSwitcher tone="dark" anchor="top start" />
          <p className="text-gray-300 text-sm">
            <Trans
              id="Copyright © {currentYear}, All Rights Reserved"
              values={{
                currentYear,
              }}
            />
          </p>
          <a
            data-element-id="page-footer-status-link"
            target="_blank"
            href="https://status.typingmind.ai/"
            className="flex items-center gap-2"
          >
            <span className="relative flex h-2 w-2">
              <PingRing className="bg-green-400" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-gray-300 text-sm">
              <Trans id="All systems operational" />
            </span>
          </a>
        </CopyrightAllRigColumn>
      </div>
    </footer>
  );
}

function FooterWordmark(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center cursor-default gap-2 px-2 py-1.5 text-xl font-semibold rounded-xl"
      {...props}
    />
  );
}

function CopyrightAllRigColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col border-t border-gray-700 pt-8 gap-2 md:flex-row justify-between items-center"
      {...props}
    />
  );
}
