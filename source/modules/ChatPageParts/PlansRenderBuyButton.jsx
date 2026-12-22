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
            <th className={joinClassNames(text, "w-2/5 px-2 sm:px-3 py-3")} />
            {plans.map((plan) => (
              <th
                className={joinClassNames(
                  text,
                  "px-2 sm:px-3 py-3 align-top text-center",
                )}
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
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planFeatures.flatMap((planFeature) => [
            <tr key={"group-" + planFeature.title.id}>
              <td
                colSpan={plans.length + 1}
                className="rounded-lg bg-slate-100 dark:bg-white/20 px-3 sm:px-4 py-2 sm:py-2.5 text-sm font-semibold"
              >
                {i18n._(planFeature.title)}
              </td>
            </tr>,
            ...planFeature.features.map((feature, index) => {
              const className = index
                ? "border-t border-slate-100 dark:border-zinc-800"
                : "";
              return (
                <tr key={feature.name.id}>
                  <td
                    className={joinClassNames(
                      className,
                      "px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-slate-800 dark:text-slate-200",
                    )}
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
                  </td>
                  <td
                    className={joinClassNames(
                      className,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.standard
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </td>
                  <td
                    className={joinClassNames(
                      className,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.extended
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </td>
                  <td
                    className={joinClassNames(
                      className,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.premium
                      ? checkCircleFilledIconNode
                      : widthHeightNode}
                  </td>
                </tr>
              );
            }),
          ])}
        </tbody>
      </table>
    </section>
  );
}
