import { Column } from "../../../shared/ui/Column.tsx";
import { PlansText, PaddleTotalRow } from "../PaddleSubscriptionCardElements.tsx";
import { Trans } from "@lingui/react";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { formatPaddleAmount } from "../accountHelpers.ts";

interface SubscriptionPlanSummaryProps {
  subscriptionItems: any[];
  currencyCode: boolean;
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
    <Column gap="2">
      <PlansText>
        <Trans id="lWy5a1" /* Plans */ />
      </PlansText>
      <Column gap="1.5" textSize="sm" tone="heading">
        {subscriptionItems.map((subscriptionItem, index) => (
          <SplitRow align="start" gap="3" key={subscriptionItem.product?.id || index}>
            <Text minZero breakWords>
              {subscriptionItem.product?.name || <Trans id="HX5SVx" /* Item */ />}
              {subscriptionItem.quantity > 1 ? (
                <Text tone="soft">
                  {" "}
                  {"× "}
                  {subscriptionItem.quantity}
                </Text>
              ) : null}
            </Text>
            <Text noShrink tabular>
              {formatPaddleAmount(
                Number(subscriptionItem.price?.unitPrice?.amount || 0) *
                  (subscriptionItem.quantity || 1),
                subscriptionItem.price?.unitPrice?.currencyCode || currencyCode,
              )}
            </Text>
          </SplitRow>
        ))}
        <PaddleTotalRow>
          <span>
            <Trans id="72c5Qo" /* Total */ />
          </span>
          <Text tabular>
            {formatPaddleAmount(subscriptionTotal, currencyCode)}
            <Text tone="soft" weight="normal">
              {billingIntervalLabel}
            </Text>
          </Text>
        </PaddleTotalRow>
      </Column>
    </Column>
  );
}
