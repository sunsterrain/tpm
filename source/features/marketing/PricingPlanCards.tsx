import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { DiscountRibbon } from "./DiscountRibbon.tsx";

import { PromotionCountdown } from "./PromotionCountdown.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";

import { discountPercentage } from "./discountPercentage.ts";

import { Trans } from "@lingui/react";
import { formatPrice, type getActivePromotion } from "./PromotionPricingRules.ts";
import { PriceStrikeLine } from "./ui/PriceStrikeLine.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.tsx";
import { MobileOnlyText } from "../../shared/ui/common/MobileOnlyText.tsx";

import { BrandLogo } from "./ui/BrandLogo.tsx";
import { LocalizedLink } from "./LocalizedLink.tsx";
import type { I18n } from "@lingui/core";

interface PricingPlanCardsProps {
  plans: Record<string, any>[];
  i18n: I18n;
  promotion: ReturnType<typeof getActivePromotion>;
  handleRememberPageLocale: (plan: Record<string, any>) => void;
}

export function PricingPlanCards({
  plans,
  i18n,
  promotion,
  handleRememberPageLocale,
}: PricingPlanCardsProps) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3 gap-y-3 sm:gap-y-3 sm:grid-rows-[auto_auto_1fr]">
        {plans.map((plan: any) => (
          <PricingPlanItemFrame
            data-element-id="pricing-plan-item"
            data-element-key={plan.id}
            className="grid-cols-[minmax(0,45fr)_minmax(0,55fr)] sm:gap-y-2 sm:grid-cols-[minmax(0,1fr)] sm:max-w-none sm:row-span-3"
            popular={plan?.isPopular}
            key={plan.name}
          >
            {plan?.isPopular && plan?.originalPrice ? (
              <DiscountRibbon
                className="absolute -top-2 -start-1 sm:start-auto sm:-end-1 z-10"
                percent={discountPercentage(plan)}
              />
            ) : null}
            <div className="flex flex-col items-center justify-center gap-3 w-full col-start-1 sm:row-auto row-start-1 sm:col-auto">
              <div className="flex items-center sm:justify-center gap-2">
                {plan.icon}
                <p className="text-slate-700 dark:text-slate-300 text-lg font-semibold text-start sm:text-center sm:text-base">
                  <Trans
                    id="{0}"
                    values={{
                      0: plan.name,
                    }}
                  />
                </p>
              </div>
              <div className="space-y-2">
                {plan?.originalPrice ? (
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 sm:flex-nowrap sm:gap-x-2">
                      <PlanPrice longPrice={formatPrice(plan.price).length > 3}>
                        ${formatPrice(plan.price)}
                      </PlanPrice>
                      <span className="relative shrink-0 whitespace-nowrap text-xl font-medium text-slate-600 dark:text-slate-300">
                        ${plan.originalPrice}
                        <PriceStrikeLine />
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-4xl text-center font-extrabold">${plan.price}</div>
                )}
              </div>
              {plan?.subtitle ? (
                <p className="text-center text-sm text-slate-600 dark:text-slate-300">
                  {i18n._(plan.subtitle)}
                </p>
              ) : null}
              {plan?.originalPrice ? (
                <PromotionCountdown
                  className="text-center leading-tight tracking-tight text-xs sm:text-sm"
                  promotion={promotion}
                />
              ) : null}
            </div>
            <ThemedButton
              data-element-id="pricing-plan-buy-button"
              className="group col-span-2 row-start-2 sm:col-auto sm:row-auto"
              theme={plan?.isPopular ? "blue" : "slate"}
              onClick={() => handleRememberPageLocale(plan)}
            >
              <PlanArrowIcon />
              <Trans id="Buy " />
              {plan.name}
            </ThemedButton>
            <div className="col-start-2 row-start-1 sm:col-auto sm:row-auto sm:space-y-2 sm:mt-2">
              <p className="sm:block hidden text-xs font-medium text-slate-500 dark:text-slate-400 select-none">
                {i18n._(plan.featuresHeading)}
              </p>
              <ul className="space-y-1">
                {plan.features.map((feature: any) => (
                  <li className="cursor-default" key={feature.name.id}>
                    <PlanFeatureLabel
                      data-tooltip-id={feature?.tooltip ? PRICING_TOOLTIP_ID : undefined}
                      data-tooltip-content={feature.tooltip ? i18n._(feature.tooltip) : undefined}
                      explained={feature?.tooltip}
                    >
                      <CheckCircleFilledIcon className="text-blue-600 dark:text-blue-400 w-3 h-3 shrink-0" />
                      <p className="text-sm">
                        {feature.shortName ? (
                          <>
                            <MobileOnlyText>{i18n._(feature.shortName)}</MobileOnlyText>
                            <span className="hidden sm:inline">{i18n._(feature.name)}</span>
                          </>
                        ) : (
                          i18n._(feature.name)
                        )}
                      </p>
                    </PlanFeatureLabel>
                    {feature?.logos ? (
                      <div className="flex flex-wrap items-center gap-1 ps-4 pt-1">
                        {feature.logos.map((logo: any, index: number) => (
                          <span
                            className={`shrink-0 rounded-full bg-white overflow-hidden justify-center items-center w-3.5 h-3.5 ${index >= 5 ? "hidden" : ""} ${index >= 5 ? "sm:flex" : ""} ${!(index >= 5) ? "flex" : ""}`}
                            key={logo.alt}
                          >
                            <BrandLogo
                              name={logo.sprite}
                              alt={logo.alt}
                              className="h-full w-full"
                            />
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </PricingPlanItemFrame>
        ))}
      </div>
      <PlanFootnotes>
        <Trans id="* Price does not include API costs and additional cloud storage" />{" "}
        <span>{" · "}</span>
        <div>
          <LocalizedLink
            data-element-id="pricing-privacy-link"
            target="_blank"
            href="/privacy"
            className="hover:underline"
          >
            <Trans id="Privacy policy" />
          </LocalizedLink>{" "}
          {"·"}{" "}
          <LocalizedLink
            data-element-id="pricing-terms-link"
            target="_blank"
            href="/terms"
            className="hover:underline"
          >
            <Trans id="Terms of service" />
          </LocalizedLink>
        </div>
      </PlanFootnotes>
    </div>
  );
}

function PlanPrice({
  longPrice,
  ...props
}: Omit<ComponentProps<"div">, "longPrice"> & { longPrice: boolean }) {
  return (
    <div
      className={joinClassNames(
        longPrice ? "text-3xl sm:text-4xl" : "text-4xl",
        "shrink-0 whitespace-nowrap bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-center font-extrabold text-transparent dark:from-pink-400 dark:to-red-500",
      )}
      {...props}
    />
  );
}

type PlanFeatureLabelProps = Omit<ComponentProps<"div">, "explained"> & {
  explained: boolean;
};

function PlanFeatureLabel({ explained, ...props }: PlanFeatureLabelProps) {
  return (
    <div
      className={`flex items-center gap-1 ${explained ? "underline decoration-dotted decoration-slate-500" : ""}`}
      {...props}
    />
  );
}

function PricingPlanItemFrame({
  popular,
  className,
  ...props
}: Omit<ComponentProps<"div">, "popular"> & { popular: boolean }) {
  return (
    <div
      className={`grid w-full relative rounded-2xl gap-x-2 gap-y-3 mx-auto bg-white transition-all max-w-sm ${joinClassNames(
        "dark:bg-[#09090b] sm:grid-rows-subgrid",
        popular
          ? "border-2 border-sky-500 shadow-md p-[15px]"
          : "border border-slate-900/10 dark:border-white/15 p-4",
      )} ${className ?? ""}`}
      {...props}
    />
  );
}

function PlanArrowIcon(props: ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform duration-200"
      {...props}
    />
  );
}

function PlanFootnotes(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap text-slate-500 dark:text-slate-400 items-center justify-center text-xs text-center gap-x-1 mx-auto max-w-xl"
      {...props}
    />
  );
}
