import type { PlanChange } from "../../../shared/types";
import { PlanChangeCostSummary } from "./PlanChangeCostSummary.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import {
  LoadingPreviewRow,
  PlanChangeDetailsColumn,
  UpdatedPlanColumn,
  TaxRow,
} from "../PaddleSubscriptionCardElements.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { MediumSlateParagraph } from "../ui/MediumSlateParagraph.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { formatPaddleAmount } from "../accountHelpers.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { Key, MouseEvent } from "react";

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
    <Column
      gap="3"
      style={
        isPreviewLoading
          ? {
              minHeight,
            }
          : undefined
      }
    >
      <Paragraph scale="sm" weight="medium">
        <Trans id="aOa8yK" /* Review changes */ />
      </Paragraph>
      {isPreviewLoading ? (
        <LoadingPreviewRow>
          <LoadingSpinner />
          <Trans id="WdmJIX" /* Loading preview... */ />
        </LoadingPreviewRow>
      ) : null}
      {previewError ? (
        <Text as="div" scale="sm" tone="error">
          {previewError}
        </Text>
      ) : null}
      {planChange ? (
        <PlanChangeDetailsColumn>
          {planChange.immediateTransaction ? (
            <Column gap="1" textSize="xs" tone="bodyLight">
              <MediumSlateParagraph>
                <Trans id="2qsVHx" /* Plan change details: */ />
              </MediumSlateParagraph>
              {planChange.immediateTransaction.lineItems?.map((lineItem: any, index: Key) => (
                <SplitRow key={index} align="none">
                  <span>
                    {lineItem.productName}
                    {lineItem.quantity > 1 ? ` x ${lineItem.quantity}` : null}
                    {lineItem.proration ? (
                      <Text tone="faint">
                        {" "}
                        {"("}
                        {lineItem.proration.billingPeriod ? (
                          `${new Date(lineItem.proration.billingPeriod.startsAt).toLocaleDateString(i18nLocale)} – ${new Date(lineItem.proration.billingPeriod.endsAt).toLocaleDateString(i18nLocale)}`
                        ) : (
                          <Trans id="ZqIqFk" /* prorated */ />
                        )}
                        )
                      </Text>
                    ) : null}
                  </span>
                  <span>
                    {formatPaddleAmount(lineItem.totals.total, lineItem.totals.currencyCode)}
                  </span>
                </SplitRow>
              ))}
            </Column>
          ) : null}
          {planChange.recurringTransactionDetails ? (
            <UpdatedPlanColumn>
              <MediumSlateParagraph>
                <Trans id="sgT9iy" /* Updated plan: */ />
              </MediumSlateParagraph>
              {planChange.recurringTransactionDetails.lineItems?.map(
                (lineItem: any, index: Key) => (
                  <SplitRow key={index} align="none">
                    <span>
                      {lineItem.productName}
                      {lineItem.quantity > 1 ? ` x ${lineItem.quantity}` : null}
                    </span>
                    <span>
                      {formatPaddleAmount(lineItem.totals.subtotal, lineItem.totals.currencyCode)}
                    </span>
                  </SplitRow>
                ),
              )}
              {planChange.recurringTransactionDetails.totals ? (
                <>
                  <TaxRow>
                    <span>
                      <Trans id="JpohL9" /* Tax */ />
                    </span>
                    <span>
                      {formatPaddleAmount(
                        planChange.recurringTransactionDetails.totals.tax,
                        planChange.recurringTransactionDetails.totals.currencyCode,
                      )}
                    </span>
                  </TaxRow>
                  <SplitRow weight="medium" align="none">
                    <span>
                      <Trans id="aQchvP" /* Total per billing cycle */ />
                    </span>
                    <span>
                      {formatPaddleAmount(
                        planChange.recurringTransactionDetails.totals.total,
                        planChange.recurringTransactionDetails.totals.currencyCode,
                      )}
                    </span>
                  </SplitRow>
                </>
              ) : null}
            </UpdatedPlanColumn>
          ) : null}
          {planChange.updateSummary ? <PlanChangeCostSummary planChange={planChange} /> : null}
          <Row justify="end" gap="2" mt="2">
            <ThemedButton
              data-element-id="cloud-sync-subscription-plan-back-button"
              theme="transparent"
              onClick={onBack}
            >
              <Trans id="iH8pgl" /* Back */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="cloud-sync-subscription-confirm-plan-button"
              onClick={confirmPlanChange}
              disabled={isUpdating}
            >
              {isUpdating ? <LoadingSpinner /> : null}
              <Trans id="7-Ik_w" /* Confirm change plan */ />
            </ThemedButton>
          </Row>
          {planChangeError ? (
            <Text as="div" scale="sm" tone="error">
              {planChangeError}
            </Text>
          ) : null}
        </PlanChangeDetailsColumn>
      ) : null}
    </Column>
  );
}
