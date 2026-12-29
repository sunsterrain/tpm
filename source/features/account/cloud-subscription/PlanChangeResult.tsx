import type { PlanChange } from "../../../shared/types";
import { useLingui, Trans } from "@lingui/react";
import { billingIntervalLabels, formatPaddleAmount, resolveI18nLocale } from "../accountHelpers.ts";
import type { I18n } from "@lingui/core";

interface FormatBillingIntervalInput {
  i18n: I18n;
  interval: any;
  count?: number;
}

function formatBillingInterval({ i18n, interval, count = 1 }: FormatBillingIntervalInput) {
  const billingIntervalLabel = billingIntervalLabels[interval];
  if (billingIntervalLabel) {
    return i18n._(billingIntervalLabel, {
      count,
    });
  }
  if (count === 1) {
    return `every ${interval}`;
  }
  return `every ${count} ${interval}s`;
}

/** Sentence saying what is charged now and, for a recurring plan, what follows and when. */
export function PlanChangeResult({ planChange }: { planChange: PlanChange }) {
  const { i18n } = useLingui();
  const resultCharge = planChange?.updateSummary?.result
    ? formatPaddleAmount(
        planChange.updateSummary.result.amount,
        planChange.updateSummary.result.currencyCode,
      )
    : "";
  const totals = planChange?.recurringTransactionDetails?.totals;
  const recurringCharge = totals ? formatPaddleAmount(totals.total, totals.currencyCode) : "";
  const recurringInterval = planChange?.billingCycle
    ? formatBillingInterval({
        i18n,
        interval: planChange.billingCycle.interval,
        count: planChange.billingCycle.frequency,
      })
    : "";
  const nextBilledDate = planChange?.nextBilledAt
    ? new Date(planChange.nextBilledAt).toLocaleDateString(resolveI18nLocale(i18n))
    : "";
  if (totals && planChange?.billingCycle && nextBilledDate) {
    return (
      <Trans
        id="Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurringCharge}</1> {recurringInterval} starting from <2>{nextBilledDate}</2>."
        values={{
          resultCharge,
          recurringCharge,
          recurringInterval,
          nextBilledDate,
        }}
        components={{
          0: <strong />,
          1: <strong />,
          2: <strong />,
        }}
      />
    );
  }
  if (totals && planChange?.billingCycle) {
    return (
      <Trans
        id="Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurringCharge}</1> {recurringInterval}."
        values={{
          resultCharge,
          recurringCharge,
          recurringInterval,
        }}
        components={{
          0: <strong />,
          1: <strong />,
        }}
      />
    );
  }
  return (
    <Trans
      id="Result: Your payment method will be charged <0>{resultCharge}</0> now."
      values={{
        resultCharge,
      }}
      components={{
        0: <strong />,
      }}
    />
  );
}
