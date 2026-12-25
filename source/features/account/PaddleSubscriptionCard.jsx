import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { translateSubscriptionStatus } from "./accountHelpers.js";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SubscriptionCard } from "./ui/SubscriptionCard.jsx";
import { SubscriptionStatusTag } from "./ui/SubscriptionStatusTag.jsx";
import {
  CancelledRow,
  CancelledSection,
  SelectAPlanColumn,
  UpdatePlanSection,
} from "./PaddleSubscriptionCardElements.jsx";

export function PaddleSubscriptionCard({
  subscription,
  isCancelled,
  isActive,
  i18n,
  i18nLocale,
  subscriptionStatus,
  onTogglePlanEditor,
  onManageBilling,
  isOpeningBillingPortal,
  billingPortalError,
  planSummary,
  planEditor,
  billingPortalDialog,
}) {
  return (
    <SubscriptionCard
      data-element-id="cloud-sync-paddle-subscription-item"
      data-element-key={subscription.id}
      gap="4"
    >
      <CancelledRow>
        <CancelledSection>
          {isCancelled ? (
            <SubscriptionStatusTag fill="dot">
              <Trans id="vv7kpg" /* Cancelled */ />
            </SubscriptionStatusTag>
          ) : isActive ? (
            <SubscriptionStatusTag fill="green">
              <Trans id="F6pfE9" /* Active */ />
            </SubscriptionStatusTag>
          ) : (
            <SubscriptionStatusTag className="bg-gray-500">
              {translateSubscriptionStatus({
                i18n,
                status: subscriptionStatus,
              })}
            </SubscriptionStatusTag>
          )}
          <span>
            <Trans id="Ie5XDH" /* TypingMind Cloud */ />
          </span>
        </CancelledSection>
        <UpdatePlanSection>
          {isActive ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={onTogglePlanEditor}
              nowrap
            >
              <Trans id="tIoZo5" /* Update plan */ />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={onManageBilling}
            disabled={isOpeningBillingPortal}
            nowrap
          >
            {isOpeningBillingPortal ? <LoadingSpinner /> : null}
            <span>
              <Trans id="53hao2" /* Manage Billing */ />
            </span>
          </ThemedButton>
        </UpdatePlanSection>
      </CancelledRow>
      {planSummary}
      {isCancelled && subscription?.currentBillingPeriod?.endsAt ? (
        <Text as="div" scale="xs" tone="soft">
          <Trans id="FP9FYD" /* Subscription ends at */ />
          {":"}{" "}
          <Text tone="heading">
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(i18nLocale)}
          </Text>
        </Text>
      ) : null}
      {!isCancelled && subscription?.nextBilledAt ? (
        <Text as="div" scale="xs" tone="soft">
          <Trans id="nusEoP" /* Next billing date */ />
          {":"}{" "}
          <Text tone="heading">
            {new Date(subscription.nextBilledAt).toLocaleString(i18nLocale)}
          </Text>
        </Text>
      ) : null}
      {planEditor ? <SelectAPlanColumn>{planEditor}</SelectAPlanColumn> : null}
      {billingPortalError ? (
        <Stack textSize="sm" tone="error" textAlign="center">
          {billingPortalError}
        </Stack>
      ) : null}
      {billingPortalDialog}
    </SubscriptionCard>
  );
}
