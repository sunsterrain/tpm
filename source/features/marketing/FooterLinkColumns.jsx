import { Box } from "../../shared/ui/Box.jsx";
import {
  MarketingFooterFrame,
  MarketingFooterContent,
  FooterWordmark,
  FooterLogoFrame,
  PageFooterSocialLink,
  FooterBadgeSprite,
  FooterLinkGrid,
  CopyrightAllRigColumn,
  FooterStatusDot,
} from "./MarketingFooterElements.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Row } from "../../shared/ui/Row.jsx";
import { socialLinks } from "./socialLinks.ts";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { COMPLIANCE_BADGES } from "../../shared/constants/ApplicationConstants.ts";
import { Text } from "../../shared/ui/Text.jsx";
import { StarIcon } from "../../shared/icons/libraryIcons.ts";
import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.ts";
import { FullSizeSprite } from "./ui/FullSizeSprite.jsx";
import { PageFooterLink } from "./PageFooterLink.jsx";
import { footerProductLinks } from "./footerProductLinks.jsx";
import { footerCompanyLinks } from "./footerCompanyLinks.ts";
import { footerBlogLinks } from "./footerBlogLinks.ts";
import { footerLegalLinks } from "./footerLegalLinks.ts";
import { teamExamples } from "./teamExamples.jsx";
import { industryExamples } from "./industryExamples.jsx";
import { footerCaseStudyLinks } from "./footerCaseStudyLinks.ts";
import { footerToolLinks } from "./footerToolLinks.ts";
import { guideLinks } from "./guideLinks.ts";
import { MarketingLanguageSwitcher } from "./MarketingLanguageSwitcher.jsx";
import { currentYear } from "./currentYear.ts";
import { Anchor } from "../../shared/ui/Anchor.jsx";
import { PingRing } from "../../shared/ui/text/PingRing.jsx";

export function FooterLinkColumns({ localizeHref, rememberPageLocale }) {
  const { _, i18n } = useLingui();
  return (
    <MarketingFooterFrame>
      <MarketingFooterContent>
        <ResponsiveGrid
          columns={{
            base: 1,
            md: 4,
            xl: 5,
          }}
          gap={8}
        >
          <Column spanCols="1" gap="6">
            <Column gap="2">
              <FooterWordmark>
                <FooterLogoFrame>
                  <Box
                    as="img"
                    loading="lazy"
                    decoding="async"
                    src="/logo.png"
                    alt="TypingMind"
                    box="10"
                    noShrink
                  />
                </FooterLogoFrame>
                <span>
                  Typing<Text tone="accentLight">Mind</Text>
                </span>
              </FooterWordmark>
              <Paragraph layout="start" tone="grayPale" scale="sm">
                <Trans id="Y5Q-jJ" /* Your personal AI workspace */ />
              </Paragraph>
            </Column>
            <Row as="ul" position="relative" layer="10" extraClassName="flex-row">
              {socialLinks.map((socialLink) => (
                <Box as="li" ms="-2" key={socialLink.name}>
                  <PageFooterSocialLink
                    data-element-id="page-footer-social-link"
                    data-element-key={socialLink.link}
                    href={socialLink.link}
                    target="_blank"
                  >
                    <socialLink.icon className="h-5 w-5" />
                  </PageFooterSocialLink>
                  <ScreenReaderText>{socialLink.name}</ScreenReaderText>
                </Box>
              ))}
            </Row>
            <Row as="ul" gap="2">
              {COMPLIANCE_BADGES.map((item) => (
                <Box as="li" box="14" squareAspect key={item.name}>
                  <FooterBadgeSprite alt={item.name} src={item.link} />
                </Box>
              ))}
            </Row>
            <Column as="ul" gap="4">
              <li>
                <Text layout="rowStart" className="text-yellow-400">
                  {[...[, , , , ,].keys()].map((item) => (
                    <StarIcon className="h-4 w-4 shrink-0" key={item} />
                  ))}
                </Text>
              </li>
              {REVIEW_SITE_BADGES.map(({ name, stars, smallLogo }) => (
                <Row as="li" gap="2" textSize="sm" cursor="default" key={name}>
                  <Text block w="5" noShrink>
                    <FullSizeSprite src={smallLogo} />
                  </Text>
                  <p>
                    <Trans
                      id="uTy7Fp"
                      /* {stars} on {name} */ values={{
                        stars,
                        name,
                      }}
                    />
                  </p>
                </Row>
              ))}
            </Column>
          </Column>
          <FooterLinkGrid>
            {PageFooterLink({
              name: _({
                id: "N0qXpE" /* Products */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerProductLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "uyJsf6" /* About */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerCompanyLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "s-MGs7" /* Resources */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerBlogLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "Q_eZYF" /* Legal & Security */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerLegalLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "FvET-4" /* Use cases */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: [...teamExamples, ...industryExamples],
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "5xK1jE" /* Customer stories */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerCaseStudyLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "9d6Ymc" /* Free tools */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: footerToolLinks,
            })}
            <Box as="br" layout="block" from="onlyPhone" />
            {PageFooterLink({
              name: _({
                id: "KkOthv" /* Guide */,
              }),
              i18n,
              localizeHref,
              rememberPageLocale,
              data: guideLinks,
            })}
          </FooterLinkGrid>
        </ResponsiveGrid>
        <CopyrightAllRigColumn>
          <MarketingLanguageSwitcher tone="dark" anchor="top start" />
          <Paragraph tone="grayPale" scale="sm">
            <Trans
              id="M3uJX7"
              /* Copyright © {currentYear}, All Rights Reserved */ values={{
                currentYear,
              }}
            />
          </Paragraph>
          <Anchor
            data-element-id="page-footer-status-link"
            target="_blank"
            href="https://status.typingmind.ai/"
            layout="row"
            gap="2"
          >
            <Text position="relative" flex box="2">
              <PingRing fill="green-400" />
              <FooterStatusDot />
            </Text>
            <Text tone="grayPale" scale="sm">
              <Trans id="UQbwrz" /* All systems operational */ />
            </Text>
          </Anchor>
        </CopyrightAllRigColumn>
      </MarketingFooterContent>
    </MarketingFooterFrame>
  );
}
