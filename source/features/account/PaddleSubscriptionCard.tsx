import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { translateSubscriptionStatus } from "./accountHelpers.ts";
import { Trans } from "@lingui/react";

import { SubscriptionCard } from "./ui/SubscriptionCard.tsx";
import { SubscriptionStatusTag } from "./ui/SubscriptionStatusTag.tsx";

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
      className="gap-4"
    >
      <div className="flex justify-between items-start flex-row gap-3 flex-wrap">
        <div className="text-sm font-semibold inline-flex items-center flex-wrap gap-2.5">
          {isCancelled ? (
            <SubscriptionStatusTag className="bg-red-500">
              <Trans id="Cancelled" />
            </SubscriptionStatusTag>
          ) : isActive ? (
            <SubscriptionStatusTag className="bg-green-500">
              <Trans id="Active" />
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
            <Trans id="TypingMind Cloud" />
          </span>
        </div>
        <div className="shrink-0 inline-flex items-center gap-2 flex-wrap">
          {isActive ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={onTogglePlanEditor}
              className="whitespace-nowrap"
            >
              <Trans id="Update plan" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            loading={isOpeningBillingPortal}
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={onManageBilling}
            disabled={isOpeningBillingPortal}
            className="whitespace-nowrap"
          >
            <Trans id="Manage Billing" />
          </ThemedButton>
        </div>
      </div>
      {planSummary}
      {isCancelled && subscription?.currentBillingPeriod?.endsAt ? (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="Subscription ends at" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(i18nLocale)}
          </span>
        </div>
      ) : null}
      {!isCancelled && subscription?.nextBilledAt ? (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="Next billing date" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.nextBilledAt).toLocaleString(i18nLocale)}
          </span>
        </div>
      ) : null}
      {planEditor ? (
        <div className="flex flex-col mt-1 gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
          {planEditor}
        </div>
      ) : null}
      {billingPortalError ? (
        <div className="text-sm text-red-500 text-center">{billingPortalError}</div>
      ) : null}
      {billingPortalDialog}
    </SubscriptionCard>
  );
}
