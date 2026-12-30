import type { ComponentProps } from "react";

import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.tsx";
import { licenseComparisonRows } from "./licenseComparisonRows.ts";
import { FeatureDescription } from "./PricingTooltip.tsx";
import { useLingui, Trans } from "@lingui/react";

import { ComparisonFeatureRow } from "./ui/ComparisonFeatureRow.tsx";
import { FeatureMarkSlot } from "./ui/FeatureMarkSlot.tsx";

function ComparisonHighlight(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute rounded-2xl border-blue-500 inset-y-0 pointer-events-none border-2 start-[25%] w-[41.6667%]"
      {...props}
    />
  );
}

export function LicenseCostComparison() {
  const { i18n, _: translate } = useLingui();
  const cellBorderClass = "border-t border-slate-900/10 dark:border-white/10";
  return (
    <section className="mt-20 text-start space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          <Trans id="One license vs. monthly subscriptions" />
        </h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          <Trans
            id="How TypingMind compares to <0>ChatGPT Plus and Claude Pro</0>"
            components={{
              0: <span className="inline-block" />,
            }}
          />
        </p>
      </div>
      <div className="bg-white dark:bg-[#09090b]">
        <div className="relative hidden sm:block">
          <div className="grid grid-cols-12">
            <div className="text-slate-600 dark:text-slate-300 text-sm font-semibold px-5 py-4 col-span-3" />
            <div className="flex items-center gap-2 mx-auto px-5 py-4 col-span-5">
              <img
                src="/logo.png"
                alt={""}
                aria-hidden="true"
                className="h-6 w-6 shrink-0 rounded-md"
              />
              <span className="text-base font-semibold">TypingMind</span>
            </div>
            <div className="mx-auto col-span-4 px-5 py-4 text-base font-semibold">
              <Trans id="ChatGPT Plus/Claude Pro" />
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-900/10 dark:border-white/10">
            {licenseComparisonRows.map((licenseComparisonRow, index) => (
              <div className="grid grid-cols-12" key={licenseComparisonRow.label.id}>
                <div
                  className={`text-sm font-semibold px-5 py-4 col-span-3 ${index > 0 ? "border-slate-900/10 dark:border-white/10" : ""} ${index > 0 ? "border-t" : ""}`}
                >
                  {i18n._(licenseComparisonRow.label)}
                </div>
                <ComparisonFeatureRow
                  className={`col-span-5 ${index > 0 ? "border-slate-900/10 dark:border-white/10" : ""} ${index > 0 ? "border-t" : ""}`}
                >
                  <span className="sm:mt-0.5">
                    <IncludedMark />
                  </span>
                  <span>
                    <FeatureDescription features={licenseComparisonRow.typingmind} i18n={i18n} />
                  </span>
                </ComparisonFeatureRow>
                <ComparisonFeatureRow
                  className={`col-span-4 ${index > 0 ? "border-slate-900/10 dark:border-white/10" : ""} ${index > 0 ? "border-t" : ""}`}
                >
                  <span className="sm:mt-0.5">
                    <ExcludedMark />
                  </span>
                  <span>
                    <FeatureDescription features={licenseComparisonRow.subs} i18n={i18n} />
                  </span>
                </ComparisonFeatureRow>
              </div>
            ))}
          </div>
          <ComparisonHighlight aria-hidden="true" />
        </div>
        <ul className="border-slate-900/10 dark:border-white/10 rounded-2xl overflow-hidden border sm:hidden">
          {licenseComparisonRows.map((licenseComparisonRow) => (
            <li className="p-4 space-y-3" key={licenseComparisonRow.label.id}>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                {i18n._(licenseComparisonRow.label)}
              </p>
              <div className="space-y-2 p-3 rounded-2xl border-blue-600 border-2 dark:border-blue-400">
                <div className="flex items-center gap-1.5 text-base font-semibold">
                  <IncludedMark />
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
                <p className="text-slate-800 dark:text-slate-200 text-sm ps-6">
                  <FeatureDescription features={licenseComparisonRow.typingmind} i18n={i18n} />
                </p>
              </div>
              <div className="space-y-2 rounded-xl px-3">
                <div className="flex items-center gap-1.5 text-base font-semibold text-slate-700 dark:text-slate-300">
                  <ExcludedMark />
                  <span>ChatGPT Plus / Claude Pro</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200 text-sm ps-6">
                  <FeatureDescription features={licenseComparisonRow.subs} i18n={i18n} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function IncludedMark() {
  return (
    <FeatureMarkSlot>
      <CheckCircleFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
    </FeatureMarkSlot>
  );
}

function ExcludedMark() {
  return (
    <FeatureMarkSlot>
      <CircleLineIcon className="w-4 h-4 text-orange-400 dark:text-orange-300" />
    </FeatureMarkSlot>
  );
}
