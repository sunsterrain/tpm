import { PricingFeatureLinks } from "./PricingFeatureLinks.jsx";
import { PurchasedLicensePanel } from "./PurchasedLicensePanel.jsx";
import { PricingTestimonials } from "./PricingTestimonials.jsx";
import { MoreWaysToBuy } from "./MoreWaysToBuy.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PricingPlanItem } from "./PricingPlanItem.jsx";
import { licensePlans } from "./licensePlans.jsx";
import { failedToLoadPaddleCheckoutMessage } from "../account/failedToLoadPaddleCheckoutMessage.js";
import { AB_LANDING_CTA_KEY, AB_PRICING_TIERS_KEY } from "./experimentKeys.js";
import { readStoredAbVariant } from "./readStoredAbVariant.js";
import { getOrAssignAbVariant } from "./getOrAssignAbVariant.js";
import { pricingLocaleMap } from "./pricingLocaleMap.js";
import { paidLicensePlans } from "./paidLicensePlans.js";

import { PricingTooltip } from "./PricingTooltip.jsx";

import { useLicenseKey } from "../account/accountPreferences.js";
import { initializePaddle } from "@paddle/paddle-js";

import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../../services/browser/RuntimeEnvironment.js";
import { trackVercelEvent } from "../account/accountHelpers.js";
import { captureAttributionFromUrl, getAttributionParams } from "../../i18n/Localization.js";
import SharedEnvironment from "../../services/api/SharedEnvironment.js";
import { useActivePromotion } from "./useActivePromotion.js";
import { getActivePromotion } from "./PromotionPricingRules.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { LicenseCostComparison } from "./LicenseCostComparison.jsx";

import { FrequentlyAskedQuestions } from "./FrequentlyAskedQuestions.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";

import { Box } from "../../shared/ui/Box.jsx";

import {
  ContinuouslyUpdatedColumn,
  ContinuouslyUpdatedHeading,
} from "./LicensePricingElements.jsx";

function readStoredReferralCode() {
  try {
    return window.localStorage.getItem("tmReferralCode") || null;
  } catch {
    return null;
  }
}

export function LicensePricing({ onChangeLicenseKey, licensePayload, showBranding = true }) {
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [isBuyingAnother, setIsBuyingAnother] = useState(false);
  const [isPlansExpanded, setIsPlansExpanded] = useState(false);
  const [showsAllTestimonials, setShowsAllTestimonials] = useState(false);
  const paddleRef = useRef(null);
  const activePromotion = getActivePromotion();
  const discountedPlans = licensePlans.map((licensePlan) =>
    licensePlan.id === "premium"
      ? {
          ...licensePlan,
          ...activePromotion.premium,
        }
      : licensePlan,
  );
  const runningPromotion = useActivePromotion();
  const initializeCheckout = async () => {
    try {
      paddleRef.current = await initializePaddle({
        environment: getBillingEnvironment(),
        token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        eventCallback: function (event) {
          if (event.name === "checkout.completed") {
            const transaction_id = event.data?.transaction_id;
            window.location.href = "/?paddle_transaction_id=" + transaction_id;
          }
        },
      });
    } catch (error) {
      window.alert(CoreI18n._(failedToLoadPaddleCheckoutMessage));
      console.error("Failed to load Paddle", error);
      captureException(error);
    }
  };
  const startCheckout = useEffectEvent(() => initializeCheckout());
  useEffect(() => {
    startCheckout();
    captureAttributionFromUrl();
    trackVercelEvent("show-pricing-page", {
      [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
      [AB_PRICING_TIERS_KEY]: getOrAssignAbVariant(AB_PRICING_TIERS_KEY),
    });
  }, []);
  const handleRememberPageLocale = (plan) => {
    if (!isOwnAppUrl(window.location.origin)) {
      window.location.href = `${getNormalizedIndividualAppUrl()}/buy`;
      return;
    }
    const match = document.cookie.match(/(?:^|;\s*)tm_referral=([^;]+)/);
    const cookieReferralCode = match ? decodeURIComponent(match[1]) : null;
    const tmReferralCode = cookieReferralCode || readStoredReferralCode() || null;
    const landingCtaVariant = readStoredAbVariant(AB_LANDING_CTA_KEY);
    const pricingTiersVariant = readStoredAbVariant(AB_PRICING_TIERS_KEY);
    const customData = {
      ...(tmReferralCode
        ? {
            tmReferralCode,
          }
        : {}),
      ...getAttributionParams(),
      ...(landingCtaVariant
        ? {
            [AB_LANDING_CTA_KEY]: landingCtaVariant,
          }
        : {}),
      ...(pricingTiersVariant
        ? {
            [AB_PRICING_TIERS_KEY]: pricingTiersVariant,
          }
        : {}),
    };
    rememberPageLocale();
    const pricingLocale = pricingLocaleMap[i18n.locale];
    paddleRef.current?.Checkout.open({
      ...(pricingLocale
        ? {
            settings: {
              locale: pricingLocale,
            },
          }
        : {}),
      discountCode: plan.paddleDiscountCode,
      items: [
        {
          priceId: plan.paddlePriceID,
          quantity: 1,
        },
      ],
      ...(Object.keys(customData).length > 0
        ? {
            customData,
          }
        : {}),
    });
  };
  const isPaidLicensePlan = paidLicensePlans.includes(licensePayload?.payload?.plan);
  return (
    <Box tone="strong" antialiased>
      {licenseKey && onChangeLicenseKey && !isBuyingAnother ? (
        <PurchasedLicensePanel
          isPaidLicensePlan={isPaidLicensePlan}
          licenseKey={licenseKey}
          onChangeLicenseKey={onChangeLicenseKey}
          licensePayload={licensePayload}
          setIsBuyingAnother={setIsBuyingAnother}
          initializeCheckout={initializeCheckout}
        />
      ) : (
        <PricingPlanItem
          showBranding={showBranding}
          translate={_}
          campaign={runningPromotion}
          plans={discountedPlans}
          i18n={i18n}
          promotion={activePromotion}
          handleRememberPageLocale={handleRememberPageLocale}
          onChangeLicenseKey={onChangeLicenseKey}
          isExpanded={isPlansExpanded}
          setIsExpanded={setIsPlansExpanded}
        />
      )}
      <PricingTestimonials
        showAllTestimonials={showsAllTestimonials}
        setShowAllTestimonials={setShowsAllTestimonials}
      />
      <section>
        <LicenseCostComparison />
      </section>
      <MoreWaysToBuy
        handleRememberPageLocale={handleRememberPageLocale}
        localizeHref={localizeHref}
      />
      <ContinuouslyUpdatedColumn as="section">
        <ContinuouslyUpdatedHeading>
          <Trans id="h902gP" /* Continuously updated */ />
        </ContinuouslyUpdatedHeading>
        <Paragraph scale="sm" weight="medium">
          <Trans
            id="3-bTLm"
            /* We've shipped <0>100+</0> updates in the last 6 months. You'll never get left behind on ne... */ components={{
              0: <b />,
            }}
          />
        </Paragraph>
        <ThemedButton
          data-element-id="pricing-changelog-link"
          theme="white"
          text="sm"
          fitWidth
          mx="auto"
          target="_blank"
          as="a"
          href={localizeHref("https://www.typingmind.com/changelog")}
        >
          <Trans id="wSbUOV" /* View full changelog → */ />
        </ThemedButton>
      </ContinuouslyUpdatedColumn>
      <PricingFeatureLinks />
      <Stack mt="24">
        <FrequentlyAskedQuestions showTitle={true} />
      </Stack>
      <PricingTooltip />
    </Box>
  );
}
