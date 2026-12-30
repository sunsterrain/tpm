import type { ElementType, ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { tooltip } from "../../shared/ui/tooltip.ts";
import { LandingPromotionDialog } from "./LandingPromotionDialog.tsx";
import { LandingHighlightsPanel } from "./LandingHighlightsPanel.tsx";

import { LandingPageHero } from "./LandingPageHero.tsx";
import { LandingPowerfulFeatures } from "./LandingPowerfulFeatures.tsx";
import { LandingPluginsSection } from "./LandingPluginsSection.tsx";
import { LandingPrivacySection } from "./LandingPrivacySection.tsx";
import { LandingWhyTypingMindSection } from "./LandingWhyTypingMindSection.tsx";

import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import { LandingReviewsSection } from "./LandingReviewsSection.tsx";
import { featureGroups } from "./featureGroups.ts";

import { LandingSectionSpacer } from "./LandingSectionSpacer.tsx";

import { landingCustomerLogos } from "./landingCustomerLogos.ts";

import { SpriteImage, useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { useLingui, Trans } from "@lingui/react";

import { LandingSaleBannerButton } from "./LandingSaleBannerButton.tsx";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.tsx";

import { TestimonialsCarousel } from "./TestimonialsCarousel.tsx";
import { MarketingFooter } from "./MarketingFooter.tsx";

import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";

import { LandingSection } from "./ui/LandingSection.tsx";

interface LandingFeatureListSectionProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

function LandingFeatureListSection({ ctaText, onBuyClick }: LandingFeatureListSectionProps) {
  const { i18n } = useLingui();
  return (
    <NeedMoreDetailsGotchaSection as="section">
      <h2 className="text-center text-4xl sm:text-5xl font-semibold">
        <Trans id="Need more details? Gotcha" />
      </h2>
      <div
        style={{
          scrollbarWidth: "thin",
          msOverflowStyle: "thin" as any,
          scrollbarColor: "#4b5563 #1a1c1f",
        }}
        className="max-w-6xl mx-auto overflow-x-auto"
      >
        <ul className="mx-auto w-[1600px] @[970px]:max-w-[950px] columns-6 @[970px]:columns-3 cursor-default">
          {featureGroups.map((featureGroup, index) => (
            <LandingFeatureRow
              className={`${featureGroup?.type === "group" ? "text-base" : "text-sm"} ${featureGroup?.type === "group" ? "font-semibold" : ""}`}
              groupHeading={featureGroup?.type === "group"}
              first={index === 0}
              key={index}
            >
              {i18n._(featureGroup.name)}
            </LandingFeatureRow>
          ))}
        </ul>
      </div>
      <LandingBuyLicenseButton placement="all-features" ctaText={ctaText} onClick={onBuyClick} />
    </NeedMoreDetailsGotchaSection>
  );
}

interface LandingPageContentProps {
  withPopup: boolean;
  withHero: boolean;
  withBanner: boolean;
  showFloatingTeamAd: boolean;
  showTryFreeButton: boolean;
  showFooter: boolean;
  ctaText: boolean | undefined;
  openBuyDialog: () => void;
  onTryNow: () => void;
  onClose: () => void;
}

function LandingPageContent({
  withPopup,
  withHero,
  withBanner,
  showFloatingTeamAd,
  showTryFreeButton,
  showFooter,
  ctaText,
  openBuyDialog,
  onTryNow,
  onClose,
}: LandingPageContentProps) {
  const { _: translate } = useLingui();
  const { localizeHref } = useSiteLocale();
  return (
    <>
      {withBanner ? <LandingSaleBannerButton onClick={openBuyDialog} /> : null}
      {withHero ? (
        <>
          <div
            className={`w-full absolute -z-10 opacity-60 top-0 h-[600px] bg-gradient-to-b from-blue-100 via-cyan-50 to-white ${withPopup ? "rounded-t-2xl" : ""} ${withPopup ? "sm:rounded-t-[45px]" : ""}`}
          />
          <div className="px-4 z-[60] mt-12 sm:mt-24">
            <div className="justify-start items-center gap-x-2 md:gap-x-2 inline-flex">
              <LandingLogoImage decoding="async" src="/logo.png" alt="TypingMind" />
              <div className="text-base md:text-xl">
                <span className="text-slate-900 font-bold font-inter leading-10">Typing</span>
                <span className="text-blue-600 font-bold font-inter leading-10">Mind</span>
              </div>
              {showFloatingTeamAd ? (
                <>
                  <div className="h-6 w-[2px] bg-gray-300" />
                  <LandingTeamSolutionLink
                    data-element-id="landing-team-solution-link"
                    target="_blank"
                    {...tooltip(translate("Explore our solution for teams"))}
                    href={localizeHref("https://custom.typingmind.com/?ref=typingmind")}
                  >
                    <Trans id="For Teams" />
                  </LandingTeamSolutionLink>
                </>
              ) : null}
            </div>
          </div>
          <LandingPageHero
            ctaText={ctaText}
            openBuyDialog={openBuyDialog}
            showTryFreeButton={showTryFreeButton}
            onTryNow={onTryNow}
          />
          <LandingSectionSpacer />
        </>
      ) : null}
      <LandingWhyTypingMindSection
        openBuyDialog={openBuyDialog}
        ctaText={ctaText}
        translate={translate}
      />
      <LandingSectionSpacer />
      <TrustedBySection as="section">
        <div className="flex flex-col space-y-3 mx-auto max-w-2xl gap-1">
          <h3 className="text-2xl sm:text-3xl font-semibold text-center">
            <Trans id="Trusted by the world's top organizations" />
          </h3>
          <p className="text-sm text-slate-100">
            <Trans id="From universities and colleges, startups to Fortune 500 companies, TypingMind is the go-to AI workspace for their members who use AI every day in their work" />
          </p>
        </div>
        <div className="grid grid-cols-2 @[540px]:grid-cols-5 items-center justify-center mx-auto">
          {landingCustomerLogos.map((landingCustomerLogo, index) => (
            <div className="flex items-center justify-center -m-2 md:-m-4" key={index}>
              <div className="aspect-square w-24 grayscale sm:w-28">
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </div>
            </div>
          ))}
        </div>
        <LandingBuyLicenseButton
          placement="trusted-organizations"
          ctaText={ctaText}
          onClick={openBuyDialog}
          fitWidth={false}
        />
      </TrustedBySection>
      <LandingPowerfulFeatures ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingReviewsSection
        translate={translate}
        openBuyDialog={openBuyDialog}
        ctaText={ctaText}
      />
      <LandingSectionSpacer />
      <LandingHighlightsPanel ctaText={ctaText} openBuyDialog={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingPluginsSection ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingPrivacySection ctaText={ctaText} onBuyClick={openBuyDialog} />
      <LandingSectionSpacer />
      <LandingSection id="home-customers-reviews" className="max-w-6xl">
        <div className="flex flex-col text-start gap-4">
          <GradientDotBadge>
            <Trans id="Testimonials" />
          </GradientDotBadge>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10 items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-5xl font-semibold sm:text-6xl">
                <Trans id="What our customers say" />
              </h2>
              <p className="text-slate-700 text-base">
                <Trans id="With hundreds of thousands of productive users using TypingMind daily, here's what they have to say." />
              </p>
            </div>
            <ReviewSiteBadgeRow size="small" />
          </div>
        </div>
        <TestimonialsCarousel />
        <LandingBuyLicenseButton
          placement="testimonials"
          ctaText={ctaText}
          onClick={openBuyDialog}
          className="mx-auto"
        />
      </LandingSection>
      <LandingSectionSpacer />
      <LandingFeatureListSection ctaText={ctaText} onBuyClick={openBuyDialog} />
      {showFooter ? (
        <MarketingFooter handleBuyLicenseKey={openBuyDialog} handleTryForFree={onClose} />
      ) : null}
    </>
  );
}

interface LandingPageProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
  onTryNow: () => void;
  onClosed?: () => void;
  withPopup?: boolean;
  withHero?: boolean;
  withBanner?: boolean;
  showFloatingTeamAd?: boolean;
  showTryFreeButton?: boolean;
  showFooter?: boolean;
  ctaText?: boolean;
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
}: LandingPageProps) {
  const openBuyDialog = () => {
    trackVercelEvent("landing-get-lifetime-license-clicked");
    setOpenBuy(true);
  };

  const content = (
    <LandingPageContent
      withPopup={withPopup}
      withHero={withHero}
      withBanner={withBanner}
      showFloatingTeamAd={showFloatingTeamAd}
      showTryFreeButton={showTryFreeButton}
      showFooter={showFooter}
      ctaText={ctaText}
      openBuyDialog={openBuyDialog}
      onTryNow={onTryNow}
      onClose={() => setOpen(false)}
    />
  );
  return withPopup ? (
    <LandingPromotionDialog open={open} onClosed={onClosed} setOpen={setOpen}>
      {content}
    </LandingPromotionDialog>
  ) : (
    content
  );
}

function NeedMoreDetailsGotchaSection({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="relative bg-neutral-900 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10 sm:space-y-16 text-white overflow-hidden"
      {...props}
    />
  );
}

function LandingLogoImage(props: ComponentProps<"img">) {
  return (
    <img
      className="flex-col rounded-lg md:rounded-lg w-8 h-8 md:w-8 md:h-8 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

function LandingTeamSolutionLink(props: ComponentProps<"a">) {
  return (
    <a
      className="text-gray-400 text-sm font-semibold block border-transparent transition group border-b md:text-lg hover:text-gray-600 hover:border-b-blue-500 border-gray-400 hover:border-solid -mb-[2px]"
      {...props}
    />
  );
}

function TrustedBySection({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="bg-neutral-900 px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-16 text-white"
      {...props}
    />
  );
}

type LandingFeatureRowProps = Omit<ComponentProps<"li">, "groupHeading" | "first"> & {
  groupHeading: boolean;
  first: boolean;
};

function LandingFeatureRow({ groupHeading, first, className, ...props }: LandingFeatureRowProps) {
  return (
    <li
      className={`flex items-start mb-1 transition-all ${joinClassNames("text-slate-100", groupHeading ? (first ? "" : "mt-5") : "")} ${className ?? ""}`}
      {...props}
    />
  );
}
