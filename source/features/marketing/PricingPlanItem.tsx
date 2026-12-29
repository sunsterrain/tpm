import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";

import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";

import type { Translate } from "../../shared/types";

import { PricingPlanCards } from "./PricingPlanCards.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { LicenseGuarantees } from "./LicenseGuarantees.tsx";
import { KeyIcon } from "../../shared/icons/KeyIcon.tsx";

import { SpriteImage } from "../../i18n/SiteLocaleHook.tsx";
import { Trans } from "@lingui/react";
import { PricingSaleHeadlinePanel } from "./PricingSaleHeadlinePanel.tsx";
import { PlansRenderBuyButton } from "./PlansRenderBuyButton.tsx";

import type { getActivePromotion } from "./PromotionPricingRules.ts";
import type { I18n } from "@lingui/core";

interface PricingPlanItemProps {
  showBranding: boolean;
  translate: Translate;
  campaign: { percentOff: any; code: any; endDate: any; endDateShort: any } | null;
  plans: Record<string, any>[];
  i18n: I18n;
  promotion: ReturnType<typeof getActivePromotion>;
  handleRememberPageLocale: (plan: Record<string, any>) => void;
  onChangeLicenseKey: (event?: MouseEvent<HTMLButtonElement>) => void;
  isExpanded: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
}

export function PricingPlanItem({
  showBranding,
  translate,
  campaign,
  plans,
  i18n,
  promotion,
  handleRememberPageLocale,
  onChangeLicenseKey,
  isExpanded,
  setIsExpanded,
}: PricingPlanItemProps) {
  return (
    <section>
      <div className="flex flex-col relative isolate pb-6 gap-6">
        <PlanTopGlow />
        <PlanTopLine />
        <PlanBottomLine />
        <div
          className={`flex items-center justify-center ${showBranding ? "sm:justify-between" : ""}`}
        >
          {showBranding ? (
            <div className="hidden sm:flex items-center gap-2">
              <img
                src="/logo.png"
                alt="TypingMind"
                width="100"
                height="100"
                className="h-7 w-7 rounded-lg"
              />
              <span className="text-lg font-bold">
                Typing
                <span className="text-blue-600 dark:text-blue-400">Mind</span>
              </span>
            </div>
          ) : null}
          <ReviewsRow>
            <img
              src="/assets/onboarding/four-half-stars-trustpilot.svg"
              alt={translate("4.6 stars")}
              width="512"
              height="96"
              className="h-4 w-auto"
            />
            <span>
              <Trans
                id="<0>4.6 · 628</0> reviews"
                components={{
                  0: <span className="font-semibold" />,
                }}
              />
            </span>
            <span className="flex items-center gap-1">
              <SpriteImage
                src="/assets/landing-page/trustpilot-logo.svg"
                alt={""}
                aria-hidden="true"
                width="800"
                height="761"
                className="block h-3.5 w-3.5 shrink-0"
              />
              <span className="font-semibold text-slate-900 dark:text-white">Trustpilot</span>
            </span>
          </ReviewsRow>
        </div>
        <div className="space-y-2">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">
            <Trans id="Get a lifetime license" />
          </h2>
          <div className="text-slate-600 dark:text-slate-300 text-base text-center">
            <div>
              <Trans id="Buy once, use forever" />
            </div>
            {campaign ? <PricingSaleHeadlinePanel campaign={campaign} /> : null}
          </div>
        </div>
        <PricingPlanCards
          plans={plans}
          i18n={i18n}
          promotion={promotion}
          handleRememberPageLocale={handleRememberPageLocale}
        />
        <LicenseGuarantees />
      </div>
      <div className="w-full text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {onChangeLicenseKey ? (
            <ThemedButton
              data-element-id="pricing-have-license-key-button"
              onClick={() => onChangeLicenseKey()}
              className="!text-sm"
              theme="transparent"
            >
              <KeyIcon className="w-3.5 h-3.5" />
              <Trans id="I already have a License Key" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="pricing-compare-plans-button"
            className="!text-sm group"
            theme="transparent"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((wasExpanded) => !wasExpanded)}
          >
            <PlanExpandArrow expanded={isExpanded} />
            <Trans id="Compare all plan features" />
          </ThemedButton>
        </div>
        {isExpanded ? (
          <PlansRenderBuyButton
            plans={plans}
            renderBuyButton={(plan) => {
              const theme = plan?.isPopular ? "blue" : "slate";
              return (
                <ThemedButton
                  data-element-id="pricing-comparison-buy-button"
                  data-element-key={plan.id}
                  className="w-full !text-sm !h-9 !px-2"
                  theme={theme}
                  onClick={() => handleRememberPageLocale(plan)}
                >
                  <Trans id="Buy " />
                  <span className="hidden sm:inline">{plan.name}</span>
                </ThemedButton>
              );
            }}
          />
        ) : null}
      </div>
    </section>
  );
}

function PlanTopGlow(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-full rounded-t-3xl bg-gradient-to-r from-cyan-50 via-blue-200/70 to-yellow-100/60 dark:from-purple-400/25 dark:via-blue-500/25 dark:to-yellow-300/15"
      {...props}
    />
  );
}

function PlanTopLine(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 top-0 -z-10 block h-56 rounded-t-3xl bg-[linear-gradient(to_bottom,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_bottom,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

function PlanBottomLine(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute -inset-x-4 sm:-inset-x-6 bottom-0 -z-10 block h-40 bg-[linear-gradient(to_top,rgba(255,255,255,1)_0%,rgba(255,255,255,0.92)_25%,rgba(255,255,255,0.7)_45%,rgba(255,255,255,0.4)_65%,rgba(255,255,255,0.15)_82%,rgba(255,255,255,0)_100%)] dark:bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_25%,rgba(9,9,11,0.7)_45%,rgba(9,9,11,0.4)_65%,rgba(9,9,11,0.15)_82%,rgba(9,9,11,0)_100%)]"
      {...props}
    />
  );
}

function ReviewsRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-2 rounded-full text-xs px-3 py-1.5 w-fit max-w-full whitespace-nowrap bg-green-500/10 dark:bg-green-500/20"
      {...props}
    />
  );
}

type PlanExpandArrowProps = Omit<ComponentProps<typeof ArrowDownIcon>, "expanded"> & {
  expanded: boolean;
};

function PlanExpandArrow({ expanded, ...props }: PlanExpandArrowProps) {
  return (
    <ArrowDownIcon
      className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-180" : "group-hover:translate-y-0.5 duration-200"}`}
      {...props}
    />
  );
}
