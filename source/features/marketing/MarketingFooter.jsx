import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useState } from "react";
import { LandingSpacer } from "./LandingSpacer.jsx";
import { footerCompanyLinks } from "./footerCompanyLinks.js";
import { footerLegalLinks } from "./footerLegalLinks.js";
import { footerCaseStudyLinks } from "./footerCaseStudyLinks.js";
import { footerToolLinks } from "./footerToolLinks.js";
import { socialLinks } from "./socialLinks.js";
import { iconEntries } from "../workspace/iconEntries.jsx";
import { footerBlogLinks } from "./footerBlogLinks.js";
import { teamExamples } from "./teamExamples.jsx";
import { industryExamples } from "./industryExamples.jsx";
import { guideLinks } from "./guideLinks.js";
import { currentYear } from "../chat/ChatPage.jsx";
import { REVIEW_SITE_BADGES } from "./reviewSiteBadges.js";
import { StarIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { COMPLIANCE_BADGES } from "../../shared/constants/ApplicationConstants.js";
import { TeamPromotionPanel } from "./TeamPromotionPanel.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { TurnstileWidget } from "../authentication/TurnstileWidget.jsx";
import { PageFooterLink } from "./PageFooterLink.jsx";
import { MarketingLanguageSwitcher } from "./MarketingLanguageSwitcher.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Anchor } from "../../shared/ui/Anchor.jsx";
import { FullSizeSprite } from "../../shared/ui/icons/FullSizeSprite.jsx";
import { PingRing } from "../../shared/ui/text/PingRing.jsx";
import {
  CopyrightAllRigColumn,
  FooterBadgeSprite,
  FooterCallToAction,
  FooterDecoration,
  FooterLinkGrid,
  FooterLogoFrame,
  FooterStatusDot,
  FooterWordmark,
  MarketingFooterContent,
  MarketingFooterFrame,
  MarketingFooterHeading,
  PageFooterNewsletterEmailInput,
  PageFooterNewsletterSubmitButton,
  PageFooterSocialLink,
  ResponsiveGridSection,
} from "./MarketingFooterElements.jsx";

export function MarketingFooter({
  handleBuyLicenseKey,
  handleTryForFree,
  showTeamAdCTA = true,
  showBuyCTA = true,
}) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cfToken, onVerify] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [showOnVerifyRefreshKey, setShowOnVerifyRefreshKey] = useState(false);
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isSubmitting && cfToken) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            cfToken,
          }),
        });
        if (!response.ok) {
          setIsSubmitting(false);
          const responseData = await response.json();
          toast.error(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) ||
              _({
                id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
              }),
            {
              duration: 5e3,
            },
          );
          return;
        }
        setIsSubmitting(false);
        setEmail("");
        toast.success(
          _({
            id: "hIaynT" /* Successfully subscribed to the newsletter! */,
          }),
          {
            duration: 5e3,
          },
        );
      } catch (error) {
        console.error("Error subscribing to newsletter:", error);
        setIsSubmitting(false);
        toast.error(
          _({
            id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
          }),
          {
            duration: 5e3,
          },
        );
      } finally {
        onVerify("");
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
    }
  };
  return (
    <>
      {showTeamAdCTA ? <TeamPromotionPanel /> : null}
      {showBuyCTA ? (
        <>
          <LandingSpacer />
          <FooterCallToAction as="section">
            <ResponsiveGridSection>
              <ResponsiveGrid
                columns={{
                  base: 1,
                  md: 5,
                }}
                gap={6}
                className="z-10 relative"
              >
                <div className="md:col-span-3 space-y-5">
                  <MarketingFooterHeading>
                    <Trans
                      id="1q5uLv"
                      /* Set up your own <0> AI workspace now</0> */ components={{
                        0: <Text inlineBlock />,
                      }}
                    />
                  </MarketingFooterHeading>
                  <CenteredRow className="md:justify-start" gap="2">
                    <ThemedButton
                      data-element-id="page-footer-buy-license-button"
                      onClick={() => {
                        rememberPageLocale();
                        handleBuyLicenseKey?.();
                      }}
                      group
                      fitWidth
                    >
                      <Trans id="Wc4YZZ" /* Get a lifetime license */ />
                    </ThemedButton>
                    {handleTryForFree ? (
                      <ThemedButton
                        data-element-id="page-footer-try-free-button"
                        onClick={handleTryForFree}
                        group
                        fitWidth
                        theme="white"
                      >
                        <Trans id="XjMylT" /* Try for free */ />
                      </ThemedButton>
                    ) : null}
                  </CenteredRow>
                </div>
                <Column className="md:col-span-2" gap="2" gapLg="4">
                  <Paragraph
                    layout="start"
                    scale="sm"
                    className="text-slate-200"
                  >
                    <Trans
                      id="1eJWrj" /* Get notified about new features and future giveaways by subscribing to our newsletter 👇 */
                    />
                  </Paragraph>
                  <WrappingRow
                    as="form"
                    data-element-id="page-footer-newsletter-form"
                    onSubmit={handleSubmit}
                    gap="2"
                    align="center"
                    fullWidth
                  >
                    <PageFooterNewsletterEmailInput
                      data-element-id="page-footer-newsletter-email-input"
                      placeholder={_({
                        id: "C3nD_1" /* Enter your email */,
                      })}
                      type="email"
                      name="email"
                      id="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      onFocus={() => setShowOnVerifyRefreshKey(true)}
                      required={true}
                    />
                    <PageFooterNewsletterSubmitButton
                      data-element-id="page-footer-newsletter-submit-button"
                      type="submit"
                      disabled={
                        isSubmitting || (showOnVerifyRefreshKey && !cfToken)
                      }
                    >
                      {isSubmitting
                        ? _({
                            id: "GDNcGc" /* Subscribing */,
                          })
                        : _({
                            id: "qmm0gd" /* Notify Me */,
                          })}
                    </PageFooterNewsletterSubmitButton>
                    {showOnVerifyRefreshKey ? (
                      <TurnstileWidget
                        onVerify={onVerify}
                        refreshKey={refreshKey}
                      />
                    ) : null}
                  </WrappingRow>
                </Column>
              </ResponsiveGrid>
              <FooterDecoration>
                <img
                  loading="lazy"
                  decoding="async"
                  src="/assets/landing-page/YCMCbxm.webp"
                  className="sm:w-32 sm:h-32 w-20 h-20"
                />
              </FooterDecoration>
            </ResponsiveGridSection>
          </FooterCallToAction>
        </>
      ) : null}
      <LandingSpacer />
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
            <Column className="col-span-1" gap="6">
              <Column gap="2">
                <FooterWordmark>
                  <FooterLogoFrame>
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/logo.png"
                      alt="TypingMind"
                      className="w-10 h-10 shrink-0"
                    />
                  </FooterLogoFrame>
                  <span>
                    Typing<span className="text-blue-500">Mind</span>
                  </span>
                </FooterWordmark>
                <Paragraph layout="start" tone="grayPale" scale="sm">
                  <Trans id="Y5Q-jJ" /* Your personal AI workspace */ />
                </Paragraph>
              </Column>
              <Row
                as="ul"
                position="relative"
                layer="10"
                extraClassName="flex-row"
              >
                {socialLinks.map((socialLink) => (
                  <li className="-ms-2" key={socialLink.name}>
                    <PageFooterSocialLink
                      data-element-id="page-footer-social-link"
                      data-element-key={socialLink.link}
                      href={socialLink.link}
                      target="_blank"
                    >
                      <socialLink.icon className="h-5 w-5" />
                    </PageFooterSocialLink>
                    <ScreenReaderText>{socialLink.name}</ScreenReaderText>
                  </li>
                ))}
              </Row>
              <Row as="ul" gap="2">
                {COMPLIANCE_BADGES.map((item) => (
                  <li className="h-14 w-14 aspect-square" key={item.name}>
                    <FooterBadgeSprite alt={item.name} src={item.link} />
                  </li>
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
                  <Row
                    as="li"
                    gap="2"
                    textSize="sm"
                    cursor="default"
                    key={name}
                  >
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
                data: iconEntries,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "uyJsf6" /* About */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCompanyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "s-MGs7" /* Resources */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerBlogLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "Q_eZYF" /* Legal & Security */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerLegalLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "FvET-4" /* Use cases */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: [...teamExamples, ...industryExamples],
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "5xK1jE" /* Customer stories */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCaseStudyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "9d6Ymc" /* Free tools */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerToolLinks,
              })}
              <br className="sm:hidden block" />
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
                  currentYear: currentYear,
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
                <PingRing className="bg-green-400" />
                <FooterStatusDot />
              </Text>
              <Text tone="grayPale" scale="sm">
                <Trans id="UQbwrz" /* All systems operational */ />
              </Text>
            </Anchor>
          </CopyrightAllRigColumn>
        </MarketingFooterContent>
      </MarketingFooterFrame>
    </>
  );
}
