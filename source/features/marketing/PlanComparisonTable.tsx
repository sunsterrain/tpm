import type { ComponentProps } from "react";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { planFeatures } from "./planFeatures.ts";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.tsx";
import { Trans, useLingui } from "@lingui/react";

const COMPARED_PLAN_IDS = ["standard", "extended", "premium"];

// Tick or cross that says whether a plan has the feature
function PlanFeatureAvailability({ isIncluded }: { isIncluded: boolean }) {
  const { _: translate } = useLingui();
  return isIncluded ? (
    <CheckCircleFilledIcon
      className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
      aria-label={translate("Included")}
    />
  ) : (
    <CircleLineIcon
      className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto"
      aria-label={translate("Not included")}
    />
  );
}

interface ComparisonBuyButtonProps {
  plan: Record<string, any>;
  onBuy: (plan: Record<string, any>) => void;
}

function ComparisonBuyButton({ plan, onBuy }: ComparisonBuyButtonProps) {
  return (
    <ThemedButton
      data-element-id="pricing-comparison-buy-button"
      data-element-key={plan.id}
      className="w-full !text-sm !h-9 !px-2"
      theme={plan.isPopular ? "blue" : "slate"}
      onClick={() => onBuy(plan)}
    >
      <Trans id="Buy " />
      <span className="hidden sm:inline">{plan.name}</span>
    </ThemedButton>
  );
}

interface PlanComparisonTableProps {
  plans: Record<string, any>[];
  onBuy: (plan: Record<string, any>) => void;
}

export function PlanComparisonTable({ plans, onBuy }: PlanComparisonTableProps) {
  const { i18n } = useLingui();
  return (
    <section className="text-start bg-white dark:bg-[#09090b] overflow-x-auto sm:overflow-x-visible">
      <table className="w-full min-w-[320px] text-start border-separate border-spacing-0">
        <thead>
          <tr>
            <th className="px-2 py-3 sticky bg-white z-10 top-0 w-2/5 sm:px-3 dark:bg-[#09090b]" />
            {plans.map((plan) => (
              <th
                className="text-center px-2 py-3 align-top sticky bg-white z-10 top-0 sm:px-3 dark:bg-[#09090b]"
                key={plan.id}
              >
                <div className="space-y-2">
                  <div className="text-sm sm:text-base font-semibold">{plan.name}</div>
                  <ComparisonBuyButton plan={plan} onBuy={onBuy} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planFeatures.flatMap((planFeature) => [
            <tr key={"group-" + planFeature.title.id}>
              <PlanFeatureGroupCell colSpan={plans.length + 1}>
                {i18n._(planFeature.title)}
              </PlanFeatureGroupCell>
            </tr>,
            ...planFeature.features.map((feature: any, index: number) => {
              const rowBorderClass = index ? "border-t border-slate-100 dark:border-zinc-800" : "";
              return (
                <tr key={feature.name.id}>
                  <td
                    className={`text-slate-800 dark:text-slate-200 text-sm px-3 py-2.5 sm:px-4 sm:py-3 ${rowBorderClass ?? ""}`}
                  >
                    <PlanFeatureTitle
                      data-tooltip-id={feature.tooltip ? PRICING_TOOLTIP_ID : undefined}
                      data-tooltip-content={feature.tooltip ? i18n._(feature.tooltip) : undefined}
                      explained={feature.tooltip}
                    >
                      {i18n._(feature.name)}
                    </PlanFeatureTitle>
                  </td>
                  {COMPARED_PLAN_IDS.map((planID) => (
                    <td
                      key={planID}
                      className={`text-center px-2 py-2.5 sm:px-3 sm:py-3 ${rowBorderClass ?? ""}`}
                    >
                      <PlanFeatureAvailability isIncluded={feature[planID]} />
                    </td>
                  ))}
                </tr>
              );
            }),
          ])}
        </tbody>
      </table>
    </section>
  );
}

function PlanFeatureGroupCell(props: ComponentProps<"td">) {
  return (
    <td
      className="text-sm font-semibold rounded-lg px-3 py-2 bg-slate-100 dark:bg-white/20 sm:px-4 sm:py-2.5"
      {...props}
    />
  );
}

type PlanFeatureTitleProps = Omit<ComponentProps<"span">, "explained"> & {
  explained: { id: string } | undefined;
};

function PlanFeatureTitle({ explained, ...props }: PlanFeatureTitleProps) {
  return (
    <span
      className={
        explained
          ? "underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
          : ""
      }
      {...props}
    />
  );
}
