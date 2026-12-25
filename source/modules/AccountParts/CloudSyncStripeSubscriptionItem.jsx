import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import {
  resolveI18nLocale,
  getCloudStoragePlanName,
  getSubscriptionItemProduct,
  handleI18nInterval,
  getSubscriptionItemAmount,
  getSubscriptionItemCurrency,
  messageFWsBTs4,
  translateSubscriptionStatus,
  formatStripeAmount,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SmallSlateCaptionLight } from "../components/common/SmallSlateCaptionLight.jsx";
import { MediumSlateParagraph } from "../components/common/MediumSlateParagraph.jsx";
import { Text } from "../components/ui/Text.jsx";
export function CloudSyncStripeSubscriptionItem({ subscription }) {
  const { i18n } = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isDisabled, setIsDisabled] = useState(false);
  const [text, setText] = useState("");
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
    setText("");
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
        setText(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(messageFWsBTs4),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setText(i18n._(messageFWsBTs4));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setText(i18n._(messageFWsBTs4));
        setIsDisabled(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setText(i18n._(messageFWsBTs4));
      console.error(error);
    }
    setIsDisabled(false);
  };
  return (
    <Column
      data-element-id="cloud-sync-stripe-subscription-item"
      data-element-key={subscription.id}
      rounded="lg"
      bordered
      line="slateGlass"
      fill="glass"
      padding="4"
      gap="1"
    >
      <SplitRow className="flex-row" align="start" gap="3">
        <Stack
          textSize="sm"
          weight="medium"
          layout="inline"
          align="center"
          wrapItems
          gap="2"
        >
          <span>
            {matches ? (
              <Trans id="Ie5XDH" /* TypingMind Cloud */ />
            ) : (
              cloudStoragePlanName
            )}
          </span>
          {!matches && quantity > 1 ? ` x ${quantity}` : null}
          {matches2 ? (
            <Stack
              layout="inlineBlock"
              rounded="md"
              textSize="xs"
              px="2"
              py="1"
              tone="white"
              fill="dot"
            >
              <Trans id="vv7kpg" /* Cancelled */ />
            </Stack>
          ) : matches3 ? (
            <Stack
              layout="inlineBlock"
              rounded="md"
              textSize="xs"
              px="2"
              py="1"
              tone="white"
              fill="green"
            >
              <Trans id="F6pfE9" /* Active */ />
            </Stack>
          ) : (
            <Stack
              layout="inlineBlock"
              rounded="md"
              textSize="xs"
              px="2"
              py="1"
              tone="white"
              className="bg-gray-500"
            >
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </Stack>
          )}
        </Stack>
        <LinkButton
          data-element-id="cloud-sync-stripe-subscription-manage-billing-button"
          type="button"
          onClick={handleClick}
          disabled={isDisabled}
          variant="linkSoft"
          weight="medium"
          layout="inlineRow"
          gap="1.5"
          transition="colors"
          scale="xs"
          noShrink
          className="focus-visible:underline disabled:text-slate-400 dark:disabled:text-slate-500 disabled:no-underline"
        >
          {isDisabled ? <LoadingSpinner /> : null}
          <span>
            <Trans id="2Eoi_a" /* View details */ />
          </span>
        </LinkButton>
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
          <SplitRow
            gap="2"
            pt="1"
            borderTop
            line="slateGlass"
            weight="medium"
            extraClassName="text-slate-800 dark:text-slate-100"
          >
            <span>
              <Trans id="72c5Qo" /* Total */ />
            </span>
            <span className="tabular-nums">
              {formatStripeAmount(total, subscriptionItemCurrency)}
              {handleI18nIntervalResult}
            </span>
          </SplitRow>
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
      {text ? (
        <Stack textSize="sm" tone="error" textAlign="center">
          {text}
        </Stack>
      ) : null}
    </Column>
  );
}
