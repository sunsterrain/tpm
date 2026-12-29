import { PlanFeatureTitle } from "./PlansRenderBuyButtonElements.tsx";
import { planFeatures } from "./planFeatures.ts";
import { PRICING_TOOLTIP_ID } from "./PricingTooltip.tsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { TableHeader } from "../../shared/ui/TableHeader.tsx";
import {
  PlanExcludedIcon,
  PlanFeatureCell,
  PlanFeatureGroupCell,
  PlanHeaderCell,
  PlanIncludedIcon,
  PlansTable,
  PlansTableSection,
} from "./PlansRenderBuyButtonElements.tsx";
import type { ReactNode } from "react";

const STICKY_HEADER_CLASS = "sticky top-0 z-10 bg-white dark:bg-[#09090b]";
const COMPARED_PLAN_IDS = ["standard", "extended", "premium"];

// Tick or cross that says whether a plan has the feature
function PlanFeatureAvailability({ isIncluded }: { isIncluded: boolean }) {
  const { _: translate } = useLingui();
  return isIncluded ? (
    <PlanIncludedIcon
      aria-label={translate({
        id: "C4qYgu" /* Included */,
      })}
    />
  ) : (
    <PlanExcludedIcon
      aria-label={translate({
        id: "JQUXsv" /* Not included */,
      })}
    />
  );
}

interface PlansRenderBuyButtonProps {
  plans: Record<string, any>[];
  renderBuyButton: (plan: Record<string, any>) => ReactNode;
}

export function PlansRenderBuyButton({ plans, renderBuyButton }: PlansRenderBuyButtonProps) {
  const { i18n } = useLingui();
  return (
    <PlansTableSection>
      <PlansTable>
        <thead>
          <tr>
            <TableHeader
              px="2"
              py="3"
              position="sticky"
              fill="white"
              layer="10"
              insetTo="top"
              w="2/5"
              pxSm="3"
              className="dark:bg-[#09090b]"
            />
            {plans.map((plan) => (
              <PlanHeaderCell
                position="sticky"
                fill="white"
                layer="10"
                insetTo="top"
                pxSm="3"
                className="dark:bg-[#09090b]"
                key={plan.id}
              >
                <Stack space="2">
                  <Stack textSize="sm" textSizeSm="base" weight="semibold">
                    {plan.name}
                  </Stack>
                  {renderBuyButton ? renderBuyButton(plan) : null}
                </Stack>
              </PlanHeaderCell>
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
                  <PlanFeatureCell pxSm="4" pySm="3" className={rowBorderClass}>
                    <PlanFeatureTitle
                      data-tooltip-id={feature.tooltip ? PRICING_TOOLTIP_ID : undefined}
                      data-tooltip-content={feature.tooltip ? i18n._(feature.tooltip) : undefined}
                      explained={feature.tooltip}
                    >
                      {i18n._(feature.name)}
                    </PlanFeatureTitle>
                  </PlanFeatureCell>
                  {COMPARED_PLAN_IDS.map((planID) => (
                    <TableCell
                      key={planID}
                      layout="center"
                      px="2"
                      py="2.5"
                      pxSm="3"
                      pySm="3"
                      className={rowBorderClass}
                    >
                      <PlanFeatureAvailability isIncluded={feature[planID]} />
                    </TableCell>
                  ))}
                </tr>
              );
            }),
          ])}
        </tbody>
      </PlansTable>
    </PlansTableSection>
  );
}
