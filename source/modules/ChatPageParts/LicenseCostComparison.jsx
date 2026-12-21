import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import {
  WidthHeightView2,
  licenseComparisonRows,
  renderFeatureDescription,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
export function LicenseCostComparison() {
  let { i18n, _: _ } = useLingui(),
    value = (
      <span className="inline-flex shrink-0 items-center justify-center">
        <CheckCircleFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
      </span>
    ),
    value2 = (
      <span className="inline-flex shrink-0 items-center justify-center">
        <WidthHeightView2 className="w-4 h-4 text-orange-400 dark:text-orange-300" />
      </span>
    ),
    text = "border-t border-slate-900/10 dark:border-white/10";
  return (
    <section className="mt-20 text-start space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          <Trans id="6nIz3E" />
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          <Trans
            id="vzMeTv"
            components={{
              0: <span className="inline-block" />,
            }}
          />
        </p>
      </div>
      <div className="bg-white dark:bg-[#09090b]">
        <div className="relative hidden sm:block">
          <div className="grid grid-cols-12">
            <div className="col-span-3 px-5 py-4 text-sm font-semibold text-slate-600 dark:text-slate-300" />
            <div
              className={joinClassNames(
                "col-span-5 flex items-center mx-auto gap-2 px-5 py-4",
              )}
            >
              <img
                src="/logo.png"
                alt={""}
                aria-hidden="true"
                className="h-6 w-6 shrink-0 rounded-md"
              />
              <span className="text-base font-semibold">TypingMind</span>
            </div>
            <div className="mx-auto col-span-4 px-5 py-4 text-base font-semibold">
              <Trans id="8bo68k" />
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
            {licenseComparisonRows.map((licenseComparisonRow, index) => (
              <div
                className="grid grid-cols-12"
                key={licenseComparisonRow.label.id}
              >
                <div
                  className={joinClassNames(
                    index > 0 ? text : "",
                    "col-span-3 px-5 py-4 text-sm font-semibold",
                  )}
                >
                  {i18n._(licenseComparisonRow.label)}
                </div>
                <div
                  className={joinClassNames(
                    index > 0 ? text : "",
                    "col-span-5 flex items-start gap-2.5 px-5 py-4 text-sm",
                  )}
                >
                  <span className="sm:mt-0.5">{value}</span>
                  <span>
                    {renderFeatureDescription(
                      licenseComparisonRow.typingmind,
                      i18n,
                    )}
                  </span>
                </div>
                <div
                  className={joinClassNames(
                    index > 0 ? text : "",
                    "col-span-4 flex items-start gap-2.5 px-5 py-4 text-sm",
                  )}
                >
                  <span className="sm:mt-0.5">{value2}</span>
                  <span>
                    {renderFeatureDescription(licenseComparisonRow.subs, i18n)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-[25%] w-[41.6667%] rounded-2xl border-2 border-blue-500"
          />
        </div>
        <ul className="sm:hidden overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
          {licenseComparisonRows.map((licenseComparisonRow) => (
            <li className="p-4 space-y-3" key={licenseComparisonRow.label.id}>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                {i18n._(licenseComparisonRow.label)}
              </p>
              <div className="space-y-2 rounded-2xl border-2 border-blue-600 dark:border-blue-400 p-3">
                <div className="flex items-center gap-1.5 text-base font-semibold">
                  {value}
                  <span className="flex items-center gap-1">
                    <img
                      src="/logo.png"
                      alt={""}
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 rounded"
                    />
                    TypingMind
                  </span>
                </div>
                <p className="ps-6 text-sm text-slate-800 dark:text-slate-200">
                  {renderFeatureDescription(
                    licenseComparisonRow.typingmind,
                    i18n,
                  )}
                </p>
              </div>
              <div className="space-y-2 rounded-xl px-3">
                <div className="flex items-center gap-1.5 text-base font-semibold text-slate-700 dark:text-slate-300">
                  {value2}
                  <span>ChatGPT Plus / Claude Pro</span>
                </div>
                <p className="ps-6 text-sm text-slate-800 dark:text-slate-200">
                  {renderFeatureDescription(licenseComparisonRow.subs, i18n)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
