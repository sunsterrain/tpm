import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  resolveI18nLocale,
  getCloudStoragePlanName,
  getSubscriptionItemProduct,
  handleI18nInterval,
  getSubscriptionItemAmount,
  getSubscriptionItemCurrency,
  translateSubscriptionStatus,
  formatStripeAmount,
} from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { MediumSlateParagraph } from "./ui/MediumSlateParagraph.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { PlanStatusTag } from "./ui/PlanStatusTag.jsx";
import { SubscriptionCard } from "./ui/SubscriptionCard.jsx";
import {
  CloudSyncStripeSubscriptionManageBillingButton,
  StripeTotalRow,
  TypingMindCloudSection,
} from "./StripeSubscriptionCardElements.jsx";

export function StripeSubscriptionCard({ subscription }) {
  const { i18n } = useLingui();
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
  const intervalLabel = handleI18nInterval({
    i18n,
    interval:
      dataEntry?.price?.recurring?.interval ||
      dataEntry?.plan?.interval ||
      subscription?.data?.plan?.interval,
    count: dataEntry?.price?.recurring?.interval_count || dataEntry?.plan?.interval_count || 1,
  });
  const total = subscriptionItems.reduce(
    (accumulator, item) => accumulator + getSubscriptionItemAmount(item) * (item?.quantity || 1),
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
      const response = await fetch(resolveApiOrigin() + "/api/cloud/subscriptions/manage", {
        body: JSON.stringify({
          redirect: window.location.href,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        method: "POST",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsOpeningSubscription(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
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
      gap="1"
    >
      <SplitRow className="flex-row" align="start" gap="3">
        <TypingMindCloudSection>
          <span>
            {hasSeveralItems ? <Trans id="Ie5XDH" /* TypingMind Cloud */ /> : cloudStoragePlanName}
          </span>
          {!hasSeveralItems && quantity > 1 ? ` x ${quantity}` : null}
          {isCancelled ? (
            <PlanStatusTag fill="dot">
              <Trans id="vv7kpg" /* Cancelled */ />
            </PlanStatusTag>
          ) : isRenewing ? (
            <PlanStatusTag fill="green">
              <Trans id="F6pfE9" /* Active */ />
            </PlanStatusTag>
          ) : (
            <PlanStatusTag className="bg-gray-500">
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </PlanStatusTag>
          )}
        </TypingMindCloudSection>
        <CloudSyncStripeSubscriptionManageBillingButton
          data-element-id="cloud-sync-stripe-subscription-manage-billing-button"
          type="button"
          onClick={openSubscriptionPage}
          disabled={isOpeningSubscription}
        >
          {isOpeningSubscription ? <LoadingSpinner /> : null}
          <span>
            <Trans id="2Eoi_a" /* View details */ />
          </span>
        </CloudSyncStripeSubscriptionManageBillingButton>
      </SplitRow>
      {!hasSeveralItems && dataEntry ? (
        <Text as="div" scale="xs" tone="bodyLight">
          <Trans id="a7u1N9" /* Price */ />
          {":"}{" "}
          {formatStripeAmount(
            getSubscriptionItemAmount(dataEntry),
            getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
          )}
          {quantity > 1 ? ` x ${quantity}` : null}
          {intervalLabel}
        </Text>
      ) : null}
      {hasSeveralItems ? (
        <Column textSize="xs" tone="bodyLight" gap="1">
          <MediumSlateParagraph>
            <Trans id="GuBBqJ" /* Plans: */ />
          </MediumSlateParagraph>
          {subscriptionItems.map((dataEntry, index) => (
            <SplitRow align="start" gap="2" ps="2" key={dataEntry.id || index}>
              <Text minZero breakWords>
                {getCloudStoragePlanName(getSubscriptionItemProduct(dataEntry))}
                {dataEntry.quantity > 1 ? ` x ${dataEntry.quantity}` : null}
              </Text>
              <Text noShrink tabular>
                {formatStripeAmount(
                  getSubscriptionItemAmount(dataEntry) * (dataEntry.quantity || 1),
                  getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
                )}
              </Text>
            </SplitRow>
          ))}
          <StripeTotalRow>
            <span>
              <Trans id="72c5Qo" /* Total */ />
            </span>
            <span className="tabular-nums">
              {formatStripeAmount(total, subscriptionItemCurrency)}
              {intervalLabel}
            </span>
          </StripeTotalRow>
        </Column>
      ) : null}
      {isCancelled && currentPeriodEnd ? (
        <Text as="div" scale="xs" tone="bodyLight">
          <Trans id="FP9FYD" /* Subscription ends at */ />
          {":"} {new Date(1e3 * currentPeriodEnd).toLocaleString(i18nLocale)}
        </Text>
      ) : null}
      {!isCancelled && currentPeriodEnd ? (
        <Text as="div" scale="xs" tone="bodyLight">
          <Trans id="nusEoP" /* Next billing date */ />
          {":"} {new Date(1e3 * currentPeriodEnd).toLocaleString(i18nLocale)}
        </Text>
      ) : null}
      {errorMessage ? (
        <Stack textSize="sm" tone="error" textAlign="center">
          {errorMessage}
        </Stack>
      ) : null}
    </SubscriptionCard>
  );
}
