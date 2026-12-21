import { CloudSyncPaddleSubscriptionItem } from "./CloudSubscriptionViews/CloudSyncPaddleSubscriptionItem.jsx";
import {
  resolveI18nLocale,
  handleI18nInterval,
  messageFWsBTs3,
  formatPaddleAmount,
  billingIntervalLabels,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { CLOUD_STORAGE_ADDON_OPTIONS } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import "react/jsx-runtime";
export function CloudSubscription({ subscription }) {
  let { i18n } = useLingui(),
    i18nLocale = resolveI18nLocale(i18n),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    [text2, setText2] = React.useState("select"),
    [state, setState] = React.useState(null),
    [flag3, setFlag3] = React.useState(false),
    [text3, setText3] = React.useState(""),
    [state2, setState2] = React.useState(null),
    [flag4, setFlag4] = React.useState(false),
    [text4, setText4] = React.useState(""),
    [_, callback] = React.useState(1),
    divRef = React.useRef(null),
    [count2, setCount2] = React.useState(0),
    [state3, setState3] = React.useState(null),
    items = subscription?.items || [],
    item = items[0] || null,
    id = item?.price?.id,
    quantity2 = item?.quantity || 1,
    status = subscription?.status,
    matches = subscription?.scheduledChange?.action === "cancel",
    matches2 = "active" === status && !matches,
    matches3 = "canceled" === status || matches,
    filtered = CLOUD_STORAGE_ADDON_OPTIONS.filter((item2) => item2.priceId),
    matches4 = state === id && _ === quantity2,
    billingCycle = subscription?.billingCycle,
    handleI18nIntervalResult = billingCycle
      ? handleI18nInterval({
          i18n,
          interval: billingCycle.interval,
          count: billingCycle.frequency,
        })
      : "",
    total = items.reduce(
      (accumulator, item2) =>
        accumulator +
        Number(item2?.price?.unitPrice?.amount || 0) * (item2?.quantity || 1),
      0,
    ),
    currencyCode =
      subscription?.currencyCode ||
      item?.price?.unitPrice?.currencyCode ||
      "USD",
    helper = async () => {
      setFlag(true);
      setText("");
      try {
        let response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-manage",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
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
          let data = await response.json();
          setText(
            handleI18nMessage({
              i18n,
              message: data.userMessage,
            }) || i18n._(messageFWsBTs3),
          );
          setFlag(false);
          return;
        }
        if (!response.ok) {
          setText(i18n._(messageFWsBTs3));
          setFlag(false);
          return;
        }
        let data2 = await response.json();
        if (!data2?.url) {
          setText(i18n._(messageFWsBTs3));
          setFlag(false);
          return;
        }
        setState3(data2.url);
      } catch (error) {
        setText(i18n._(messageFWsBTs3));
        console.error(error);
      }
      setFlag(false);
    },
    el = async ({ priceId, quantity }) => {
      setFlag3(true);
      setText3("");
      setState2(null);
      try {
        let response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-preview",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId,
              quantity,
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
          let data = await response.json();
          setText3(
            handleI18nMessage({
              i18n,
              message: data.userMessage,
            }) || i18n._(messageFWsBTs3),
          );
          setFlag3(false);
          return;
        }
        if (!response.ok) {
          setText3(i18n._(messageFWsBTs3));
          setFlag3(false);
          return;
        }
        let data2 = await response.json();
        setState2(data2);
      } catch (error) {
        setText3(i18n._(messageFWsBTs3));
        console.error(error);
      }
      setFlag3(false);
    },
    helper2 = (value) => {
      callback(value);
      setState2(null);
      setText3("");
    },
    helper3 = async () => {
      if (
        state &&
        window.confirm(
          i18n._({
            id: "3VodGg",
          }),
        )
      ) {
        setFlag4(true);
        setText4("");
        try {
          let response = await fetch(
            resolveApiOrigin() + "/api/cloud/subscriptions/paddle-change-plan",
            {
              body: JSON.stringify({
                subscriptionId: subscription.id,
                priceId: state,
                quantity: _,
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
            let data = await response.json();
            setText4(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
              }) || i18n._(messageFWsBTs3),
            );
            setFlag4(false);
            return;
          }
          if (!response.ok) {
            setText4(i18n._(messageFWsBTs3));
            setFlag4(false);
            return;
          }
          setFlag2(false);
          setState(null);
          setState2(null);
          window.location.reload();
        } catch (error) {
          setText4(i18n._(messageFWsBTs3));
          console.error(error);
        }
        setFlag4(false);
      }
    },
    formatPaddleAmountResult = state2?.updateSummary?.result
      ? formatPaddleAmount(
          state2.updateSummary.result.amount,
          state2.updateSummary.result.currencyCode,
        )
      : "",
    totals = state2?.recurringTransactionDetails?.totals,
    formatPaddleAmountResult2 = totals
      ? formatPaddleAmount(totals.total, totals.currencyCode)
      : "",
    text5 = state2?.billingCycle
      ? (function ({ i18n: i18n2, interval, count = 1 }) {
          let billingIntervalLabel = billingIntervalLabels[interval];
          return billingIntervalLabel
            ? i18n2._(billingIntervalLabel, {
                count,
              })
            : 1 === count
              ? `every ${interval}`
              : `every ${count} ${interval}s`;
        })({
          i18n,
          interval: state2.billingCycle.interval,
          count: state2.billingCycle.frequency,
        })
      : "",
    text6 = state2?.nextBilledAt
      ? new Date(state2.nextBilledAt).toLocaleDateString(i18nLocale)
      : "",
    value2 = (
      <Trans
        id="UdJnCk"
        values={{
          resultCharge: formatPaddleAmountResult,
        }}
        components={{
          0: <strong />,
        }}
      />
    );
  totals && state2?.billingCycle && text6
    ? (value2 = (
        <Trans
          id="ObsaEi"
          values={{
            resultCharge: formatPaddleAmountResult,
            recurringCharge: formatPaddleAmountResult2,
            recurringInterval: text5,
            nextBilledDate: text6,
          }}
          components={{
            0: <strong />,
            1: <strong />,
            2: <strong />,
          }}
        />
      ))
    : totals &&
      state2?.billingCycle &&
      (value2 = (
        <Trans
          id="--pJcP"
          values={{
            resultCharge: formatPaddleAmountResult,
            recurringCharge: formatPaddleAmountResult2,
            recurringInterval: text5,
          }}
          components={{
            0: <strong />,
            1: <strong />,
          }}
        />
      ));
  return (
    <CloudSyncPaddleSubscriptionItem
      subscription={subscription}
      Q={matches3}
      V={matches2}
      i18n={i18n}
      K={status}
      u={setFlag2}
      m={setText2}
      f={setState}
      I={callback}
      y={setState2}
      j={setText3}
      ea={helper}
      r={flag}
      W={items}
      es={currencyCode}
      ee={total}
      X={handleI18nIntervalResult}
      i={i18nLocale}
      c={flag2}
      x={text2}
      divRef={divRef}
      $={filtered}
      h={state}
      O={setText4}
      q={id}
      F={quantity2}
      _={_}
      ei={helper2}
      J={matches4}
      H={setCount2}
      el={el}
      p={flag3}
      B={count2}
      g={text3}
      v={state2}
      em={value2}
      en={helper3}
      w={flag4}
      C={text4}
      d={text}
      U={state3}
      z={setState3}
    />
  );
}
