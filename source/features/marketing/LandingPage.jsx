import { LandingFeatureRow } from "./LandingPageElements.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { LandingPromotionDialog } from "./LandingPromotionDialog.jsx";
import { LandingHighlightsPanel } from "./LandingHighlightsPanel.jsx";

import { LandingPageHero } from "./LandingPageHero.jsx";
import { LandingPowerfulFeatures } from "./LandingPowerfulFeatures.jsx";
import { LandingPluginsSection } from "./LandingPluginsSection.jsx";
import { LandingPrivacySection } from "./LandingPrivacySection.jsx";
import { LandingWhyTypingMindSection } from "./LandingWhyTypingMindSection.jsx";

import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.jsx";
import { LandingReviewsSection } from "./LandingReviewsSection.jsx";
import { featureGroups } from "./featureGroups.ts";

import { LandingSectionSpacer } from "./LandingSectionSpacer.jsx";

import { landingCustomerLogos } from "./landingCustomerLogos.ts";

import { SpriteImage, useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { useLingui, Trans } from "@lingui/react";

import { LandingSaleBannerButton } from "./LandingSaleBannerButton.jsx";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.jsx";

import { TestimonialsCarousel } from "./TestimonialsCarousel.jsx";
import { MarketingFooter } from "./MarketingFooter.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";

import { GradientDotBadge } from "./ui/GradientDotBadge.jsx";

import { LandingSection } from "./ui/LandingSection.jsx";

import {
  FeatureGroupList,
  LandingLogoImage,
  LandingLogoMind,
  LandingLogoRow,
  LandingLogoSection,
  LandingLogoTyping,
  LandingTeamSolutionLink,
  NeedMoreDetailsGotchaHeading,
  NeedMoreDetailsGotchaSection,
  TrustedByColumn,
  TrustedByHeading,
  TrustedByLogo,
  TrustedBySection,
} from "./LandingPageElements.jsx";

function LandingFeatureListSection({ ctaText, onBuyClick }) {
  const { i18n } = useLingui();
  return (
    <NeedMoreDetailsGotchaSection as="section">
      <NeedMoreDetailsGotchaHeading>
        <Trans id="hN9FU1" /* Need more details? Gotcha */ />
      </NeedMoreDetailsGotchaHeading>
      <Stack
        style={{
          scrollbarWidth: "thin",
          msOverflowStyle: "thin",
          scrollbarColor: "#4b5563 #1a1c1f",
        }}
        maxWidth="6xl"
        mx="auto"
        overflow="xAuto"
      >
        <FeatureGroupList>
          {featureGroups.map((featureGroup, index) => (
            <LandingFeatureRow
              textSize={featureGroup?.type === "group" ? "base" : "sm"}
              weight={featureGroup?.type === "group" ? "semibold" : undefined}
              groupHeading={featureGroup?.type === "group"}
              first={index === 0}
              key={index}
            >
              {i18n._(featureGroup.name)}
            </LandingFeatureRow>
          ))}
        </FeatureGroupList>
      </Stack>
      <LandingBuyLicenseButton placement="all-features" ctaText={ctaText} onClick={onBuyClick} />
    </NeedMoreDetailsGotchaSection>
  );
}

export function LandingPage({
  open,
  setOpen,
  setOpenBuy,
  onTryNow,
  onClosed,
  withPopup = true,
  withHero = true,
  withBanner = false,
  showFloatingTeamAd = true,
  showTryFreeButton = true,
  showFooter = true,
  ctaText,
}) {
  const { _ } = useLingui();
  const { localizeHref } = useSiteLocale();
  const openBuyDialog = () => {
    trackVercelEvent("landing-get-lifetime-license-clicked");
    setOpenBuy(true);
  };

  const renderBanner = () => (
    <>
      {withBanner ? <LandingSaleBannerButton onClick={openBuyDialog} /> : null}
      {withHero ? (
        <>
          <Box
            fullWidth
            position="absolute"
            layer="-10"
            opacity="60"
            insetTo="top"
            h="600px"
            roundedTop={withPopup ? "2xl" : undefined}
            roundedTopSm={withPopup ? "45px" : undefined}
            className="bg-gradient-to-b from-blue-100 via-cyan-50 to-white"
          />
          <LandingLogoSection>
            <LandingLogoRow>
              <LandingLogoImage decoding="async" src="/logo.png" alt="TypingMind" />
              <Box textSize="base" textSizeMd="xl">
                <LandingLogoTyping>Typing</LandingLogoTyping>
                <LandingLogoMind>Mind</LandingLogoMind>
              </Box>
              {showFloatingTeamAd ? (
                <>
                  <Box h="6" w="2px" className="bg-gray-300" />
                  <LandingTeamSolutionLink
                    data-element-id="landing-team-solution-link"
                    target="_blank"
                    {...tooltip(
                      _({
                        id: "VSZEwA" /* Explore our solution for teams */,
                      }),
                    )}
                    href={localizeHref("https://custom.typingmind.com/?ref=typingmind")}
                  >
                    <Trans id="2OR4ny" /* For Teams */ />
                  </LandingTeamSolutionLink>
                </>
              ) : null}
            </LandingLogoRow>
          </LandingLogoSection>
          <LandingPageHero
            ctaText={ctaText}
            openBuyDialog={openBuyDialog}
            showTryFreeButton={showTryFreeButton}
            onTryNow={onTryNow}
          />
          <LandingSectionSpacer />
        </>
      ) : null}
      <LandingWhyTypingMindSection openBuyDialog={openBuyDialog} ctaText={ctaText} _={_} />
      <LandingSectionSpacer />
      <TrustedBySection as="section">
        <TrustedByColumn>
          <TrustedByHeading>
            <Trans id="EWYcuO" /* Trusted by the world's top organizations */ />
          </TrustedByHeading>
          <Paragraph scale="sm" className="text-slate-100">
            <Trans
              id="qjExl5" /* From universities and colleges, startups to Fortune 500 companies, TypingMind is the go-to... */
            />
          </Paragraph>
        </TrustedByColumn>
        <ResponsiveGrid
          columns={{
            base: 2,
            "@540": 5,
          }}
          align="center"
          justify="center"
          mx="auto"
        >
          {landingCustomerLogos.map((landingCustomerLogo, index) => (
            <CenteredRow margin="-2" marginMd="-4" key={index}>
              <TrustedByLogo>
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </TrustedByLogo>
            </CenteredRow>
          ))}
        </ResponsiveGrid>
        <LandingBuyLicenseButton
          placement="trusted-organizations"
          ctaText={ctaText}
          onClick={openBuyDialog}
          fitWidth={false}
        />
      </TrustedBySection>
      <LandingPowerfulFeatures ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingReviewsSection _={_} openBuyDialog={openBuyDialog} ctaText={ctaText} />
      <LandingSectionSpacer />
      <LandingHighlightsPanel ctaText={ctaText} openBuyDialog={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingPluginsSection ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingPrivacySection ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingSection id="home-customers-reviews" maxWidth="6xl">
        <Column textAlign="start" gap="4">
          <GradientDotBadge>
            <Trans id="VUZDlr" /* Testimonials */ />
          </GradientDotBadge>
          <ResponsiveGrid
            columns={{
              base: 1,
              md: 2,
            }}
            gap={{
              base: 5,
              md: 10,
            }}
            align="center"
            justify="between"
          >
            <Stack space="2">
              <Text as="h2" scale="5xl" weight="semibold" textSizeSm="6xl">
                <Trans id="43OfE5" /* What our customers say */ />
              </Text>
              <Paragraph tone="slateBody" scale="base">
                <Trans
                  id="xigP7E" /* With hundreds of thousands of productive users using TypingMind daily, here's what they ha... */
                />
              </Paragraph>
            </Stack>
            <ReviewSiteBadgeRow size="small" />
          </ResponsiveGrid>
        </Column>
        <TestimonialsCarousel />
        <LandingBuyLicenseButton
          placement="testimonials"
          ctaText={ctaText}
          onClick={openBuyDialog}
          mx="auto"
        />
      </LandingSection>
      <LandingSectionSpacer />
      <LandingFeatureListSection ctaText={ctaText} onBuyClick={openBuyDialog} />
      {showFooter ? (
        <MarketingFooter
          handleBuyLicenseKey={openBuyDialog}
          handleTryForFree={() => setOpen(false)}
        />
      ) : null}
    </>
  );
  return withPopup ? (
    <>
      <LandingPromotionDialog
        open={open}
        onClosed={onClosed}
        setOpen={setOpen}
        renderBanner={renderBanner}
      />
    </>
  ) : (
    renderBanner()
  );
}
