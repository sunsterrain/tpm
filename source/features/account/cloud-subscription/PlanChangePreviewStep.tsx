import type { ComponentProps, Key, MouseEvent } from "react";

import type { PlanChange } from "../../../shared/types";
import { PlanChangeCostSummary } from "./PlanChangeCostSummary.tsx";

import { Trans } from "@lingui/react";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { MediumSlateParagraph } from "../ui/MediumSlateParagraph.tsx";

import { formatPaddleAmount } from "../accountHelpers.ts";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

interface PlanChangePreviewStepProps {
  isPreviewLoading: boolean;
  minHeight: number;
  previewError: string;
  planChange: PlanChange;
  i18nLocale: string;
  onBack: (event: MouseEvent<any>) => void;
  confirmPlanChange: (event: MouseEvent<any>) => void;
  isUpdating: boolean;
  planChangeError: string;
}

/** Second step: shows what the change will cost and asks to confirm it. */
export function PlanChangePreviewStep({
  isPreviewLoading,
  minHeight,
  previewError,
  planChange,
  i18nLocale,
  onBack,
  confirmPlanChange,
  isUpdating,
  planChangeError,
}: PlanChangePreviewStepProps) {
  return (
    <div
      className="flex flex-col gap-3"
      style={
        isPreviewLoading
          ? {
              minHeight,
            }
          : undefined
      }
    >
      <p className="text-sm font-medium">
        <Trans id="Review changes" />
      </p>
      {isPreviewLoading ? (
        <div className="flex items-center justify-center flex-1 gap-2 text-xs text-slate-500 dark:text-slate-400">
          <LoadingSpinner />
          <Trans id="Loading preview..." />
        </div>
      ) : null}
      {previewError ? <div className="text-sm text-red-500">{previewError}</div> : null}
      {planChange ? (
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-slate-50 dark:bg-white/5 text-sm">
          {planChange.immediateTransaction ? (
            <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300">
              <MediumSlateParagraph>
                <Trans id="Plan change details:" />
              </MediumSlateParagraph>
              {planChange.immediateTransaction.lineItems?.map((lineItem: any, index: Key) => (
                <div key={index} className="flex justify-between">
                  <span>
                    {lineItem.productName}
                    {lineItem.quantity > 1 ? ` x ${lineItem.quantity}` : null}
                    {lineItem.proration ? (
                      <span className="text-slate-400 dark:text-slate-500">
                        {" "}
                        {"("}
                        {lineItem.proration.billingPeriod ? (
                          `${new Date(lineItem.proration.billingPeriod.startsAt).toLocaleDateString(i18nLocale)} – ${new Date(lineItem.proration.billingPeriod.endsAt).toLocaleDateString(i18nLocale)}`
                        ) : (
                          <Trans id="prorated" />
                        )}
                        )
                      </span>
                    ) : null}
                  </span>
                  <span>
                    {formatPaddleAmount(lineItem.totals.total, lineItem.totals.currencyCode)}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
          {planChange.recurringTransactionDetails ? (
            <UpdatedPlanColumn>
              <MediumSlateParagraph>
                <Trans id="Updated plan:" />
              </MediumSlateParagraph>
              {planChange.recurringTransactionDetails.lineItems?.map(
                (lineItem: any, index: Key) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {lineItem.productName}
                      {lineItem.quantity > 1 ? ` x ${lineItem.quantity}` : null}
                    </span>
                    <span>
                      {formatPaddleAmount(lineItem.totals.subtotal, lineItem.totals.currencyCode)}
                    </span>
                  </div>
                ),
              )}
              {planChange.recurringTransactionDetails.totals ? (
                <>
                  <div className="flex justify-between border-t border-slate-200 dark:border-white/10 pt-1 mt-1">
                    <span>
                      <Trans id="Tax" />
                    </span>
                    <span>
                      {formatPaddleAmount(
                        planChange.recurringTransactionDetails.totals.tax,
                        planChange.recurringTransactionDetails.totals.currencyCode,
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>
                      <Trans id="Total per billing cycle" />
                    </span>
                    <span>
                      {formatPaddleAmount(
                        planChange.recurringTransactionDetails.totals.total,
                        planChange.recurringTransactionDetails.totals.currencyCode,
                      )}
                    </span>
                  </div>
                </>
              ) : null}
            </UpdatedPlanColumn>
          ) : null}
          {planChange.updateSummary ? <PlanChangeCostSummary planChange={planChange} /> : null}
          <div className="flex items-center justify-end gap-2 mt-2">
            <ThemedButton
              data-element-id="cloud-sync-subscription-plan-back-button"
              theme="transparent"
              onClick={onBack}
            >
              <Trans id="Back" />
            </ThemedButton>
            <ThemedButton
              data-element-id="cloud-sync-subscription-confirm-plan-button"
              onClick={confirmPlanChange}
              disabled={isUpdating}
            >
              {isUpdating ? <LoadingSpinner /> : null}
              <Trans id="Confirm change plan" />
            </ThemedButton>
          </div>
          {planChangeError ? <div className="text-sm text-red-500">{planChangeError}</div> : null}
        </div>
      ) : null}
    </div>
  );
}

function UpdatedPlanColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1"
      {...props}
    />
  );
}
