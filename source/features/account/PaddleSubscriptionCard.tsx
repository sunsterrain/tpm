import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { translateSubscriptionStatus } from "./accountHelpers.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { SubscriptionCard } from "./ui/SubscriptionCard.tsx";
import { SubscriptionStatusTag } from "./ui/SubscriptionStatusTag.tsx";
import {
  CancelledRow,
  CancelledSection,
  SelectAPlanColumn,
  UpdatePlanSection,
} from "./PaddleSubscriptionCardElements.tsx";
import type { I18n } from "@lingui/core";
import type { MouseEvent, ReactNode } from "react";

interface PaddleSubscriptionCardProps {
  subscription: any;
  isCancelled: boolean;
  isActive: boolean;
  i18n: I18n;
  i18nLocale: string;
  subscriptionStatus: any;
  onTogglePlanEditor: (event: MouseEvent<any>) => void;
  onManageBilling: (event: MouseEvent<any>) => void;
  isOpeningBillingPortal: boolean;
  billingPortalError: string;
  planSummary: ReactNode;
  planEditor: ReactNode;
  billingPortalDialog: ReactNode;
}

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
}: PaddleSubscriptionCardProps) {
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
            <SubscriptionStatusTag fill="gray-500">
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
            loading={isOpeningBillingPortal}
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={onManageBilling}
            disabled={isOpeningBillingPortal}
            nowrap
          >
            <Trans id="53hao2" /* Manage Billing */ />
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
