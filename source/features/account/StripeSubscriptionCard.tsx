import type { StripeSubscription } from "../../shared/types";
import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import {
  resolveI18nLocale,
  getCloudStoragePlanName,
  getSubscriptionItemProduct,
  formatIntervalSuffix,
  getSubscriptionItemAmount,
  getSubscriptionItemCurrency,
  translateSubscriptionStatus,
  formatStripeAmount,
} from "./accountHelpers.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState, type Key, type ComponentProps } from "react";

import { MediumSlateParagraph } from "./ui/MediumSlateParagraph.tsx";

import { PlanStatusTag } from "./ui/PlanStatusTag.tsx";
import { SubscriptionCard } from "./ui/SubscriptionCard.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

function CloudSyncStripeSubscriptionManageBillingButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      className="font-medium inline-flex items-center gap-1.5 transition-colors text-xs shrink-0 focus-visible:underline disabled:text-slate-400 dark:disabled:text-slate-500 disabled:no-underline"
      {...props}
    />
  );
}

export function StripeSubscriptionCard({ subscription }: { subscription: StripeSubscription }) {
  const { i18n }: any = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isOpeningSubscription, setIsOpeningSubscription] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const subscriptionItems = subscription?.data?.items?.data || [];
  const hasSeveralItems = subscriptionItems.length > 1;
  const dataEntry = subscriptionItems[0] || null;
  const status = subscription?.data?.status;
  const cancelsAtPeriodEnd = !!subscription?.data?.cancel_at_period_end;
  const isCancelled =
    status === "cancelled" || status === "canceled" || (status === "active" && cancelsAtPeriodEnd);
  const isRenewing = status === "active" && !cancelsAtPeriodEnd;
  const cloudStoragePlanName = getCloudStoragePlanName(
    getSubscriptionItemProduct(dataEntry) || subscription?.data?.plan?.product,
  );
  const quantity = dataEntry?.quantity || subscription?.data?.quantity || 1;
  const intervalLabel = formatIntervalSuffix({
    i18n,
    interval:
      dataEntry?.price?.recurring?.interval ||
      dataEntry?.plan?.interval ||
      subscription?.data?.plan?.interval,
    count: dataEntry?.price?.recurring?.interval_count || dataEntry?.plan?.interval_count || 1,
  });
  const total = subscriptionItems.reduce(
    (accumulator: any, item: any) =>
      accumulator + getSubscriptionItemAmount(item) * (item?.quantity || 1),
    0,
  );
  const subscriptionItemCurrency =
    getSubscriptionItemCurrency(dataEntry) || subscription?.data?.currency || "usd";
  const currentPeriodEnd =
    Number(subscription?.data?.current_period_end ?? dataEntry?.current_period_end ?? 0) || null;
  const openSubscriptionPage = async () => {
    setIsOpeningSubscription(true);
    setErrorMessage("");
    try {
      const response = await fetchAsCloudUser(
        resolveApiOrigin() + "/api/cloud/subscriptions/manage",
        {
          body: {
            redirect: window.location.href,
          },
          method: "POST",
        },
      );
      const responseError = await getResponseError({ i18n, response });
      if (responseError) {
        setErrorMessage(responseError);
        setIsOpeningSubscription(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsOpeningSubscription(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsOpeningSubscription(false);
  };
  return (
    <SubscriptionCard
      data-element-id="cloud-sync-stripe-subscription-item"
      data-element-key={subscription.id}
      className="gap-1"
    >
      <div className="flex justify-between items-start flex-row gap-3">
        <div className="text-sm font-medium inline-flex items-center flex-wrap gap-2">
          <span>{hasSeveralItems ? <Trans id="TypingMind Cloud" /> : cloudStoragePlanName}</span>
          {!hasSeveralItems && quantity > 1 ? ` x ${quantity}` : null}
          {isCancelled ? (
            <PlanStatusTag className="bg-red-500">
              <Trans id="Cancelled" />
            </PlanStatusTag>
          ) : isRenewing ? (
            <PlanStatusTag className="bg-green-500">
              <Trans id="Active" />
            </PlanStatusTag>
          ) : (
            <PlanStatusTag className="bg-gray-500">
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </PlanStatusTag>
          )}
        </div>
        <CloudSyncStripeSubscriptionManageBillingButton
          loading={isOpeningSubscription}
          data-element-id="cloud-sync-stripe-subscription-manage-billing-button"
          type="button"
          onClick={openSubscriptionPage}
          disabled={isOpeningSubscription}
        >
          <Trans id="View details" />
        </CloudSyncStripeSubscriptionManageBillingButton>
      </div>
      {!hasSeveralItems && dataEntry ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="Price" />
          {":"}{" "}
          {formatStripeAmount(
            getSubscriptionItemAmount(dataEntry),
            getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
          )}
          {quantity > 1 ? ` x ${quantity}` : null}
          {intervalLabel}
        </div>
      ) : null}
      {hasSeveralItems ? (
        <div className="flex flex-col text-xs text-slate-600 dark:text-slate-300 gap-1">
          <MediumSlateParagraph>
            <Trans id="Plans:" />
          </MediumSlateParagraph>
          {subscriptionItems.map((dataEntry: any, index: Key) => (
            <div
              className="flex justify-between items-start gap-2 ps-2"
              key={dataEntry.id || index}
            >
              <span className="min-w-0 break-words">
                {getCloudStoragePlanName(getSubscriptionItemProduct(dataEntry))}
                {dataEntry.quantity > 1 ? ` x ${dataEntry.quantity}` : null}
              </span>
              <span className="shrink-0 tabular-nums">
                {formatStripeAmount(
                  getSubscriptionItemAmount(dataEntry) * (dataEntry.quantity || 1),
                  getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
                )}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center gap-2 pt-1 border-t border-slate-200 dark:border-white/10 font-medium text-slate-800 dark:text-slate-100">
            <span>
              <Trans id="Total" />
            </span>
            <span className="tabular-nums">
              {formatStripeAmount(total, subscriptionItemCurrency)}
              {intervalLabel}
            </span>
          </div>
        </div>
      ) : null}
      {isCancelled && currentPeriodEnd ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="Subscription ends at" />
          {":"} {new Date(1000 * currentPeriodEnd).toLocaleString(i18nLocale)}
        </div>
      ) : null}
      {!isCancelled && currentPeriodEnd ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="Next billing date" />
          {":"} {new Date(1000 * currentPeriodEnd).toLocaleString(i18nLocale)}
        </div>
      ) : null}
      {errorMessage ? <div className="text-sm text-red-500 text-center">{errorMessage}</div> : null}
    </SubscriptionCard>
  );
}
