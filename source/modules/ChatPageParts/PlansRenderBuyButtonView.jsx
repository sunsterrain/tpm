import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  WidthHeightView2,
  planFeatures,
  PRICING_TOOLTIP_ID,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
export function PlansRenderBuyButtonView({ plans, renderBuyButton }) {
  let { i18n, _: a } = useLingui(),
    n = (
      <CheckCircleFilledIcon
        aria-label={a({
          id: "C4qYgu",
        })}
        className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
      />
    ),
    i = (
      <WidthHeightView2
        aria-label={a({
          id: "JQUXsv",
        })}
        className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto"
      />
    ),
    r = "sticky top-0 z-10 bg-white dark:bg-[#09090b]";
  return (
    <section className="text-start bg-white dark:bg-[#09090b] overflow-x-auto sm:overflow-x-visible">
      <table className="w-full min-w-[320px] text-start border-separate border-spacing-0">
        <thead>
          <tr>
            <th className={joinClassNames(r, "w-2/5 px-2 sm:px-3 py-3")} />
            {plans.map((e) => (
              <th
                className={joinClassNames(
                  r,
                  "px-2 sm:px-3 py-3 align-top text-center",
                )}
                key={e.id}
              >
                <div className="space-y-2">
                  <div className="text-sm sm:text-base font-semibold">
                    {e.name}
                  </div>
                  {renderBuyButton ? renderBuyButton(e) : null}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {planFeatures.flatMap((t) => [
            <tr key={"group-" + t.title.id}>
              <td
                colSpan={plans.length + 1}
                className="rounded-lg bg-slate-100 dark:bg-white/20 px-3 sm:px-4 py-2 sm:py-2.5 text-sm font-semibold"
              >
                {i18n._(t.title)}
              </td>
            </tr>,
            ...t.features.map((e, t) => {
              let a = t ? "border-t border-slate-100 dark:border-zinc-800" : "";
              return (
                <tr key={e.name.id}>
                  <td
                    className={joinClassNames(
                      a,
                      "px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-slate-800 dark:text-slate-200",
                    )}
                  >
                    <span
                      data-tooltip-id={e.tooltip ? PRICING_TOOLTIP_ID : void 0}
                      data-tooltip-content={
                        e.tooltip ? i18n._(e.tooltip) : void 0
                      }
                      className={
                        e.tooltip
                          ? "underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
                          : ""
                      }
                    >
                      {i18n._(e.name)}
                    </span>
                  </td>
                  <td
                    className={joinClassNames(
                      a,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {e.standard ? n : i}
                  </td>
                  <td
                    className={joinClassNames(
                      a,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {e.extended ? n : i}
                  </td>
                  <td
                    className={joinClassNames(
                      a,
                      "px-2 sm:px-3 py-2.5 sm:py-3 text-center",
                    )}
                  >
                    {e.premium ? n : i}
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
