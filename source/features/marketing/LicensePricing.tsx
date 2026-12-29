import {
  type ComponentProps,
  type ElementType,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

import { PricingFeatureLinks } from "./PricingFeatureLinks.tsx";
import { PurchasedLicensePanel } from "./PurchasedLicensePanel.tsx";
import { PricingTestimonials } from "./PricingTestimonials.tsx";
import { MoreWaysToBuy } from "./MoreWaysToBuy.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PricingPlanItem } from "./PricingPlanItem.tsx";
import { licensePlans } from "./licensePlans.tsx";
import { failedToLoadPaddleCheckoutMessage } from "../account/failedToLoadPaddleCheckoutMessage.ts";
import { AB_LANDING_CTA_KEY, AB_PRICING_TIERS_KEY } from "./experimentKeys.ts";
import { readStoredAbVariant } from "./readStoredAbVariant.ts";
import { getOrAssignAbVariant } from "./getOrAssignAbVariant.ts";
import { pricingLocaleMap } from "./pricingLocaleMap.ts";
import { paidLicensePlans } from "./paidLicensePlans.ts";

import { PricingTooltip } from "./PricingTooltip.tsx";

import { useLicenseKey } from "../account/accountPreferences.ts";
import { initializePaddle } from "@paddle/paddle-js";

import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../../services/browser/RuntimeEnvironment.ts";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { captureAttributionFromUrl, getAttributionParams } from "../../i18n/Localization.ts";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import { useActivePromotion } from "./useActivePromotion.ts";
import { getActivePromotion } from "./PromotionPricingRules.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";

import { LicenseCostComparison } from "./LicenseCostComparison.tsx";

import { FrequentlyAskedQuestions } from "./FrequentlyAskedQuestions.tsx";

import type { LicensePayload } from "../../shared/types";

function readStoredReferralCode() {
  try {
    return window.localStorage.getItem("tmReferralCode") || null;
  } catch {
    return null;
  }
}

interface LicensePricingProps {
  onChangeLicenseKey: any;
  licensePayload?: LicensePayload;
  showBranding?: boolean;
  showAlreadyHasLicense?: boolean;
}

export function LicensePricing({
  onChangeLicenseKey,
  licensePayload,
  showBranding = true,
}: LicensePricingProps) {
  const { i18n, _: translate } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [isBuyingAnother, setIsBuyingAnother] = useState(false);
  const [isPlansExpanded, setIsPlansExpanded] = useState(false);
  const [showsAllTestimonials, setShowsAllTestimonials] = useState(false);
  const paddleRef = useRef<any>(null);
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
        eventCallback: function (event: any) {
          if (event.name === "checkout.completed") {
            const transaction_id = event.data?.transaction_id;
            window.location.href = "/?paddle_transaction_id=" + transaction_id;
          }
        },
      } as any);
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
  const handleRememberPageLocale = (plan: Record<string, any>) => {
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
    <div className="text-slate-900 dark:text-white antialiased">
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
          translate={translate}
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
        <h3 className="text-center text-xl sm:text-2xl font-semibold">
          <Trans id="Continuously updated" />
        </h3>
        <p className="text-sm font-medium">
          <Trans
            id="We've shipped <0>100+</0> updates in the last 6 months. You'll never get left behind on new features and AI capabilities from OpenAI, Anthropic, and Google."
            components={{
              0: <b />,
            }}
          />
        </p>
        <ThemedButton
          data-element-id="pricing-changelog-link"
          theme="white"
          className="!text-sm w-fit mx-auto"
          target="_blank"
          as="a"
          href={localizeHref("https://www.typingmind.com/changelog")}
        >
          <Trans id="View full changelog →" />
        </ThemedButton>
      </ContinuouslyUpdatedColumn>
      <PricingFeatureLinks />
      <div className="mt-24">
        <FrequentlyAskedQuestions showTitle={true} />
      </div>
      <PricingTooltip />
    </div>
  );
}

function ContinuouslyUpdatedColumn({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex flex-col mt-24 text-white p-4 sm:p-10 gap-4 text-center rounded-3xl bg-[url('/assets/landing-page/cta-bg.webp')] bg-cover bg-top"
      {...props}
    />
  );
}
