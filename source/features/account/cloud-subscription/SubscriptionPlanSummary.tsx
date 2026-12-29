import type { ComponentProps } from "react";

import { Trans } from "@lingui/react";

import { formatPaddleAmount } from "../accountHelpers.ts";

interface SubscriptionPlanSummaryProps {
  subscriptionItems: any[];
  currencyCode: string;
  subscriptionTotal: number;
  billingIntervalLabel: string;
}

/** The plans in the subscription and their total. */
export function SubscriptionPlanSummary({
  subscriptionItems,
  currencyCode,
  subscriptionTotal,
  billingIntervalLabel,
}: SubscriptionPlanSummaryProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <Trans id="Plans" />
      </p>
      <div className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-slate-200">
        {subscriptionItems.map((subscriptionItem, index) => (
          <div
            className="flex justify-between items-start gap-3"
            key={subscriptionItem.product?.id || index}
          >
            <span className="min-w-0 break-words">
              {subscriptionItem.product?.name || <Trans id="Item" />}
              {subscriptionItem.quantity > 1 ? (
                <span className="text-slate-500 dark:text-slate-400">
                  {" "}
                  {"× "}
                  {subscriptionItem.quantity}
                </span>
              ) : null}
            </span>
            <span className="shrink-0 tabular-nums">
              {formatPaddleAmount(
                Number(subscriptionItem.price?.unitPrice?.amount || 0) *
                  (subscriptionItem.quantity || 1),
                subscriptionItem.price?.unitPrice?.currencyCode || currencyCode,
              )}
            </span>
          </div>
        ))}
        <PaddleTotalRow>
          <span>
            <Trans id="Total" />
          </span>
          <span className="tabular-nums">
            {formatPaddleAmount(subscriptionTotal, currencyCode)}
            <span className="text-slate-500 dark:text-slate-400 font-normal">
              {billingIntervalLabel}
            </span>
          </span>
        </PaddleTotalRow>
      </div>
    </div>
  );
}

function PaddleTotalRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center mt-1 pt-2 gap-3 border-t border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white"
      {...props}
    />
  );
}
