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
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { MediumSlateParagraph } from "./ui/MediumSlateParagraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { PlanStatusTag } from "./ui/PlanStatusTag.tsx";
import { SubscriptionCard } from "./ui/SubscriptionCard.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Key, ComponentProps } from "react";

function TypingMindCloudSection(props: StackProps) {
  return (
    <Stack
      textSize="sm"
      weight="medium"
      layout="inline"
      align="center"
      wrapItems
      gap="2"
      {...props}
    />
  );
}

function CloudSyncStripeSubscriptionManageBillingButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      layout="inlineRow"
      gap="1.5"
      transition="colors"
      scale="xs"
      noShrink
      className="focus-visible:underline disabled:text-slate-400 dark:disabled:text-slate-500 disabled:no-underline"
      {...props}
    />
  );
}

function StripeTotalRow(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      gap="2"
      pt="1"
      borderTop
      line="slateGlass"
      weight="medium"
      extraClassName="text-slate-800 dark:text-slate-100"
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
      gap="1"
    >
      <SplitRow direction="row" align="start" gap="3">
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
            <PlanStatusTag fill="gray-500">
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </PlanStatusTag>
          )}
        </TypingMindCloudSection>
        <CloudSyncStripeSubscriptionManageBillingButton
          loading={isOpeningSubscription}
          data-element-id="cloud-sync-stripe-subscription-manage-billing-button"
          type="button"
          onClick={openSubscriptionPage}
          disabled={isOpeningSubscription}
        >
          <Trans id="2Eoi_a" /* View details */ />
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
          {subscriptionItems.map((dataEntry: any, index: Key) => (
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
            <Text tabular>
              {formatStripeAmount(total, subscriptionItemCurrency)}
              {intervalLabel}
            </Text>
          </StripeTotalRow>
        </Column>
      ) : null}
      {isCancelled && currentPeriodEnd ? (
        <Text as="div" scale="xs" tone="bodyLight">
          <Trans id="FP9FYD" /* Subscription ends at */ />
          {":"} {new Date(1000 * currentPeriodEnd).toLocaleString(i18nLocale)}
        </Text>
      ) : null}
      {!isCancelled && currentPeriodEnd ? (
        <Text as="div" scale="xs" tone="bodyLight">
          <Trans id="nusEoP" /* Next billing date */ />
          {":"} {new Date(1000 * currentPeriodEnd).toLocaleString(i18nLocale)}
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
