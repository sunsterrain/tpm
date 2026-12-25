import { planFeatures, PRICING_TOOLTIP_ID } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";
import { TableHeader } from "../components/ui/TableHeader.jsx";
import {
  PlanExcludedIcon,
  PlanFeatureCell,
  PlanFeatureGroupCell,
  PlanHeaderCell,
  PlanIncludedIcon,
  PlansTable,
  PlansTableSection,
} from "./PlansRenderBuyButtonElements.jsx";
export function PlansRenderBuyButton({ plans, renderBuyButton }) {
  const { i18n, _ } = useLingui();
  const checkCircleFilledIconNode = (
    <PlanIncludedIcon
      aria-label={_({
        id: "C4qYgu" /* Included */,
      })}
    />
  );
  const widthHeightNode = (
    <PlanExcludedIcon
      aria-label={_({
        id: "JQUXsv" /* Not included */,
      })}
    />
  );
  const text = "sticky top-0 z-10 bg-white dark:bg-[#09090b]";
  return (
    <PlansTableSection>
      <PlansTable>
        <thead>
          <tr>
            <TableHeader
              px="2"
              py="3"
              className={joinClassNames("w-2/5 sm:px-3", text)}
            />
            {plans.map((plan) => (
              <PlanHeaderCell
                className={joinClassNames("sm:px-3", text)}
                key={plan.id}
              >
                <Stack space="2">
                  <Stack
                    textSize="sm"
                    className="sm:text-base"
                    weight="semibold"
                  >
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
            ...planFeature.features.map((feature, index) => {
              const className = index
                ? "border-t border-slate-100 dark:border-zinc-800"
                : "";
              return (
                <tr key={feature.name.id}>
                  <PlanFeatureCell
                    className={joinClassNames("sm:px-4 sm:py-3", className)}
                  >
                    <span
                      data-tooltip-id={
                        feature.tooltip ? PRICING_TOOLTIP_ID : undefined
                      }
                      data-tooltip-content={
                        feature.tooltip ? i18n._(feature.tooltip) : undefined
                      }
                      className={
                        feature.tooltip
                          ? "underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
                          : ""
                      }
                    >
                      {i18n._(feature.name)}
                    </span>
                  </PlanFeatureCell>
                  <TableCell
                    layout="center"
                    px="2"
                    py="2.5"
                    className={joinClassNames("sm:px-3 sm:py-3", className)}
                  >
                    {feature.standard
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </TableCell>
                  <TableCell
                    layout="center"
                    px="2"
                    py="2.5"
                    className={joinClassNames("sm:px-3 sm:py-3", className)}
                  >
                    {feature.extended
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </TableCell>
                  <TableCell
                    layout="center"
                    px="2"
                    py="2.5"
                    className={joinClassNames("sm:px-3 sm:py-3", className)}
                  >
                    {feature.premium
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </TableCell>
                </tr>
              );
            }),
          ])}
        </tbody>
      </PlansTable>
    </PlansTableSection>
  );
}
