import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  CircleLineIcon,
  planFeatures,
  PRICING_TOOLTIP_ID,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";
import { TableHeader } from "../components/ui/TableHeader.jsx";
export function PlansRenderBuyButton({ plans, renderBuyButton }) {
  const { i18n, _ } = useLingui();
  const checkCircleFilledIconNode = (
    <CheckCircleFilledIcon
      aria-label={_({
        id: "C4qYgu" /* Included */,
      })}
      className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
    />
  );
  const widthHeightNode = (
    <CircleLineIcon
      aria-label={_({
        id: "JQUXsv" /* Not included */,
      })}
      className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto"
    />
  );
  const text = "sticky top-0 z-10 bg-white dark:bg-[#09090b]";
  return (
    <section className="text-start bg-white dark:bg-[#09090b] overflow-x-auto sm:overflow-x-visible">
      <table className="w-full min-w-[320px] text-start border-separate border-spacing-0">
        <thead>
          <tr>
            <TableHeader
              px="2"
              py="3"
              className={joinClassNames("w-2/5 sm:px-3", text)}
            />
            {plans.map((plan) => (
              <TableHeader
                layout="center"
                px="2"
                py="3"
                vertical="top"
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
              </TableHeader>
            ))}
          </tr>
        </thead>
        <tbody>
          {planFeatures.flatMap((planFeature) => [
            <tr key={"group-" + planFeature.title.id}>
              <TableCell
                colSpan={plans.length + 1}
                scale="sm"
                weight="semibold"
                rounded="lg"
                px="3"
                py="2"
                fill="slateMist"
                className="dark:bg-white/20 sm:px-4 sm:py-2.5"
              >
                {i18n._(planFeature.title)}
              </TableCell>
            </tr>,
            ...planFeature.features.map((feature, index) => {
              const className = index
                ? "border-t border-slate-100 dark:border-zinc-800"
                : "";
              return (
                <tr key={feature.name.id}>
                  <TableCell
                    tone="ink"
                    scale="sm"
                    px="3"
                    py="2.5"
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
                  </TableCell>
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
      </table>
    </section>
  );
}
