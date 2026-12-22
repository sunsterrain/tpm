import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  WidthHeightView2,
  planFeatures,
  PRICING_TOOLTIP_ID,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
export function PlansRenderBuyButtonView({ plans, renderBuyButton }) {
  let { i18n, _: _ } = useLingui(),
    value = (
      <CheckCircleFilledIcon
        aria-label={_({
          id: "C4qYgu",
        })}
        className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
      />
    ),
    value2 = (
      <WidthHeightView2
        aria-label={_({
          id: "JQUXsv",
        })}
        className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto"
      />
    ),
    text = "sticky top-0 z-10 bg-white dark:bg-[#09090b]";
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
              let text2 = index
                ? "border-t border-slate-100 dark:border-zinc-800"
                : "";
              return (
                <tr key={feature.name.id}>
                  <td
                    className={joinClassNames(
                      text2,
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
                      text2,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.standard ? value : value2}
                  </td>
                  <td
                    className={joinClassNames(
                      text2,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.extended ? value : value2}
                  </td>
                  <td
                    className={joinClassNames(
                      text2,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {feature.premium ? value : value2}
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
