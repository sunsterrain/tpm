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
import { SmallSlateCaptionLight } from "../../shared/ui/common/SmallSlateCaptionLight.jsx";
import { MediumSlateParagraph } from "../../shared/ui/common/MediumSlateParagraph.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { PlanStatusTag } from "../../shared/ui/layout/PlanStatusTag.jsx";
import { SubscriptionCard } from "../../shared/ui/layout/SubscriptionCard.jsx";
import {
  CloudSyncStripeSubscriptionManageBillingButton,
  StripeTotalRow,
  TypingMindCloudSection,
} from "./CloudSyncStripeSubscriptionItemElements.jsx";

export function CloudSyncStripeSubscriptionItem({ subscription }) {
  const { i18n } = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isDisabled, setIsDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const data = subscription?.data?.items?.data || [];
  const matches = data.length > 1;
  const dataEntry = data[0] || null;
  const status = subscription?.data?.status;
  const isMissing = !!subscription?.data?.cancel_at_period_end;
  const matches2 =
    status === "cancelled" ||
    status === "canceled" ||
    (status === "active" && isMissing);
  const matches3 = status === "active" && !isMissing;
  const cloudStoragePlanName = getCloudStoragePlanName(
    getSubscriptionItemProduct(dataEntry) || subscription?.data?.plan?.product,
  );
  const quantity = dataEntry?.quantity || subscription?.data?.quantity || 1;
  const handleI18nIntervalResult = handleI18nInterval({
    i18n,
    interval:
      dataEntry?.price?.recurring?.interval ||
      dataEntry?.plan?.interval ||
      subscription?.data?.plan?.interval,
    count:
      dataEntry?.price?.recurring?.interval_count ||
      dataEntry?.plan?.interval_count ||
      1,
  });
  const total = data.reduce(
    (accumulator, item) =>
      accumulator + getSubscriptionItemAmount(item) * (item?.quantity || 1),
    0,
  );
  const subscriptionItemCurrency =
    getSubscriptionItemCurrency(dataEntry) ||
    subscription?.data?.currency ||
    "usd";
  const NumberResult =
    Number(
      subscription?.data?.current_period_end ??
        dataEntry?.current_period_end ??
        0,
    ) || null;
  const handleClick = async () => {
    setIsDisabled(true);
    setErrorMessage("");
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/subscriptions/manage",
        {
          body: JSON.stringify({
            redirect: window.location.href,
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          method: "POST",
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsDisabled(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsDisabled(false);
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
            {matches ? (
              <Trans id="Ie5XDH" /* TypingMind Cloud */ />
            ) : (
              cloudStoragePlanName
            )}
          </span>
          {!matches && quantity > 1 ? ` x ${quantity}` : null}
          {matches2 ? (
            <PlanStatusTag fill="dot">
              <Trans id="vv7kpg" /* Cancelled */ />
            </PlanStatusTag>
          ) : matches3 ? (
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
          onClick={handleClick}
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          <span>
            <Trans id="2Eoi_a" /* View details */ />
          </span>
        </CloudSyncStripeSubscriptionManageBillingButton>
      </SplitRow>
      {!matches && dataEntry ? (
        <SmallSlateCaptionLight>
          <Trans id="a7u1N9" /* Price */ />
          {":"}{" "}
          {formatStripeAmount(
            getSubscriptionItemAmount(dataEntry),
            getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
          )}
          {quantity > 1 ? ` x ${quantity}` : null}
          {handleI18nIntervalResult}
        </SmallSlateCaptionLight>
      ) : null}
      {matches ? (
        <Column textSize="xs" tone="bodyLight" gap="1">
          <MediumSlateParagraph>
            <Trans id="GuBBqJ" /* Plans: */ />
          </MediumSlateParagraph>
          {data.map((dataEntry, index) => (
            <SplitRow align="start" gap="2" ps="2" key={dataEntry.id || index}>
              <Text minZero breakWords>
                {getCloudStoragePlanName(getSubscriptionItemProduct(dataEntry))}
                {dataEntry.quantity > 1 ? ` x ${dataEntry.quantity}` : null}
              </Text>
              <Text noShrink tabular>
                {formatStripeAmount(
                  getSubscriptionItemAmount(dataEntry) *
                    (dataEntry.quantity || 1),
                  getSubscriptionItemCurrency(dataEntry) ||
                    subscriptionItemCurrency,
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
              {handleI18nIntervalResult}
            </span>
          </StripeTotalRow>
        </Column>
      ) : null}
      {matches2 && NumberResult ? (
        <SmallSlateCaptionLight>
          <Trans id="FP9FYD" /* Subscription ends at */ />
          {":"} {new Date(1e3 * NumberResult).toLocaleString(i18nLocale)}
        </SmallSlateCaptionLight>
      ) : null}
      {!matches2 && NumberResult ? (
        <SmallSlateCaptionLight>
          <Trans id="nusEoP" /* Next billing date */ />
          {":"} {new Date(1e3 * NumberResult).toLocaleString(i18nLocale)}
        </SmallSlateCaptionLight>
      ) : null}
      {errorMessage ? (
        <Stack textSize="sm" tone="error" textAlign="center">
          {errorMessage}
        </Stack>
      ) : null}
    </SubscriptionCard>
  );
}
