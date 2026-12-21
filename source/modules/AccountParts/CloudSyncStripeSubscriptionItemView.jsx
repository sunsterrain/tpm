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
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
export function CloudSyncStripeSubscriptionItemView({ subscription }) {
  let { i18n } = useLingui(),
    i18nLocale = resolveI18nLocale(i18n),
    [isDisabled, setIsDisabled] = React.useState(false),
    [text, setText] = React.useState(""),
    data = subscription?.data?.items?.data || [],
    matches = data.length > 1,
    dataEntry = data[0] || null,
    status = subscription?.data?.status,
    isMissing = !!subscription?.data?.cancel_at_period_end,
    matches2 =
      "cancelled" === status ||
      "canceled" === status ||
      ("active" === status && isMissing),
    matches3 = "active" === status && !isMissing,
    cloudStoragePlanName = getCloudStoragePlanName(
      getSubscriptionItemProduct(dataEntry) ||
        subscription?.data?.plan?.product,
    ),
    quantity = dataEntry?.quantity || subscription?.data?.quantity || 1,
    handleI18nIntervalResult = handleI18nInterval({
      i18n,
      interval:
        dataEntry?.price?.recurring?.interval ||
        dataEntry?.plan?.interval ||
        subscription?.data?.plan?.interval,
      count:
        dataEntry?.price?.recurring?.interval_count ||
        dataEntry?.plan?.interval_count ||
        1,
    }),
    total = data.reduce(
      (accumulator, item) =>
        accumulator + getSubscriptionItemAmount(item) * (item?.quantity || 1),
      0,
    ),
    subscriptionItemCurrency =
      getSubscriptionItemCurrency(dataEntry) ||
      subscription?.data?.currency ||
      "usd",
    NumberResult =
      Number(
        subscription?.data?.current_period_end ??
          dataEntry?.current_period_end ??
          0,
      ) || null,
    handleClick = async () => {
      setIsDisabled(true);
      setText("");
      try {
        let response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/manage",
          {
            body: JSON.stringify({
              redirect: window.location.href,
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (response.status >= 400) {
          let data2 = await response.json();
          setText(
            handleI18nMessage({
              i18n,
              message: data2.userMessage,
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
        let data3 = await response.json();
        if (!data3 || !data3.url) {
          setText(i18n._(messageFWsBTs4));
          setIsDisabled(false);
          return;
        }
        window.location.href = data3.url;
      } catch (error) {
        setText(i18n._(messageFWsBTs4));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <div
      data-element-id="cloud-sync-stripe-subscription-item"
      data-element-key={subscription.id}
      className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex flex-col gap-1"
    >
      <Stack
        layout="row"
        align="start"
        justify="between"
        gap="3"
        className="flex-row"
      >
        <Stack
          layout="inline"
          align="center"
          gap="2"
          textSize="sm"
          className="font-medium flex-wrap"
        >
          <span>{matches ? <Trans id="Ie5XDH" /> : cloudStoragePlanName}</span>
          {!matches && quantity > 1 ? ` x ${quantity}` : null}
          {matches2 ? (
            <div className="text-xs text-white px-2 py-1 bg-red-500 rounded-md inline-block">
              <Trans id="vv7kpg" />
            </div>
          ) : matches3 ? (
            <div className="text-xs text-white px-2 py-1 bg-green-500 rounded-md inline-block">
              <Trans id="F6pfE9" />
            </div>
          ) : (
            <div className="text-xs text-white px-2 py-1 bg-gray-500 rounded-md inline-block">
              {translateSubscriptionStatus({
                i18n,
                status: status,
              })}
            </div>
          )}
        </Stack>
        <Button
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
            <Trans id="2Eoi_a" />
          </span>
        </Button>
      </Stack>
      {!matches && dataEntry ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="a7u1N9" />
          {":"}{" "}
          {formatStripeAmount(
            getSubscriptionItemAmount(dataEntry),
            getSubscriptionItemCurrency(dataEntry) || subscriptionItemCurrency,
          )}
          {quantity > 1 ? ` x ${quantity}` : null}
          {handleI18nIntervalResult}
        </div>
      ) : null}
      {matches ? (
        <Stack
          layout="column"
          gap="1"
          textSize="xs"
          className="text-slate-600 dark:text-slate-300"
        >
          <p className="font-medium text-slate-800 dark:text-slate-100">
            <Trans id="GuBBqJ" />
          </p>
          {data.map((item, index) => (
            <Stack
              layout="row"
              align="start"
              justify="between"
              gap="2"
              className="ps-2"
              key={item.id || index}
            >
              <span className="min-w-0 break-words">
                {getCloudStoragePlanName(getSubscriptionItemProduct(item))}
                {item.quantity > 1 ? ` x ${item.quantity}` : null}
              </span>
              <Text as="span" noShrink className="tabular-nums">
                {formatStripeAmount(
                  getSubscriptionItemAmount(item) * (item.quantity || 1),
                  getSubscriptionItemCurrency(item) || subscriptionItemCurrency,
                )}
              </Text>
            </Stack>
          ))}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 dark:border-white/10 font-medium text-slate-800 dark:text-slate-100">
            <span>
              <Trans id="72c5Qo" />
            </span>
            <span className="tabular-nums">
              {formatStripeAmount(total, subscriptionItemCurrency)}
              {handleI18nIntervalResult}
            </span>
          </div>
        </Stack>
      ) : null}
      {matches2 && NumberResult ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="FP9FYD" />
          {":"} {new Date(1e3 * NumberResult).toLocaleString(i18nLocale)}
        </div>
      ) : null}
      {!matches2 && NumberResult ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="nusEoP" />
          {":"} {new Date(1e3 * NumberResult).toLocaleString(i18nLocale)}
        </div>
      ) : null}
      {text ? (
        <Stack textSize="sm" textAlign="center" className="text-red-500">
          {text}
        </Stack>
      ) : null}
    </div>
  );
}
