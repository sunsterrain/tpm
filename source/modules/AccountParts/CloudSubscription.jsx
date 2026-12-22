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
import Cookies from "js-cookie";
import { useRef, useState } from "react";
export function CloudSubscription({ subscription }) {
  const { i18n } = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isR, setFlag] = useState(false);
  const [text, setText] = useState("");
  const [flag2, setFlag2] = useState(false);
  const [text2, setText2] = useState("select");
  const [state, setState] = useState(null);
  const [isP, setFlag3] = useState(false);
  const [text3, setText3] = useState("");
  const [responseData, setState2] = useState(null);
  const [isW, setFlag4] = useState(false);
  const [text4, setText4] = useState("");
  const [_, callback] = useState(1);
  const divRef = useRef(null);
  const [count, setCount] = useState(0);
  const [responseDataUrl, setState3] = useState(null);
  const items = subscription?.items || [];
  const item = items[0] || null;
  const id = item?.price?.id;
  const quantity = item?.quantity || 1;
  const status = subscription?.status;
  const matches = subscription?.scheduledChange?.action === "cancel";
  const matches2 = status === "active" && !matches;
  const matches3 = status === "canceled" || matches;
  const filtered = CLOUD_STORAGE_ADDON_OPTIONS.filter((item2) => item2.priceId);
  const matches4 = state === id && _ === quantity;
  const billingCycle = subscription?.billingCycle;
  const handleI18nIntervalResult = billingCycle
    ? handleI18nInterval({
        i18n,
        interval: billingCycle.interval,
        count: billingCycle.frequency,
      })
    : "";
  const total = items.reduce(
    (accumulator, dataEntry) =>
      accumulator +
      Number(dataEntry?.price?.unitPrice?.amount || 0) *
        (dataEntry?.quantity || 1),
    0,
  );
  const currencyCode =
    subscription?.currencyCode || item?.price?.unitPrice?.currencyCode || "USD";
  const handleThemedButtonClick = async () => {
    setFlag(true);
    setText("");
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/subscriptions/paddle-manage",
        {
          body: JSON.stringify({
            subscriptionId: subscription.id,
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
      const responseData = await response.json();
      if (!responseData?.url) {
        setText(i18n._(messageFWsBTs3));
        setFlag(false);
        return;
      }
      setState3(responseData.url);
    } catch (error) {
      setText(i18n._(messageFWsBTs3));
      console.error(error);
    }
    setFlag(false);
  };
  const el = async ({ priceId, quantity }) => {
    setFlag3(true);
    setText3("");
    setState2(null);
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/subscriptions/paddle-preview",
        {
          body: JSON.stringify({
            subscriptionId: subscription.id,
            priceId,
            quantity,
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
        setText3(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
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
      const responseData = await response.json();
      setState2(responseData);
    } catch (error) {
      setText3(i18n._(messageFWsBTs3));
      console.error(error);
    }
    setFlag3(false);
  };
  const helper2 = (value) => {
    callback(value);
    setState2(null);
    setText3("");
  };
  const handleThemedButtonClick2 = async () => {
    if (
      state &&
      window.confirm(
        i18n._({
          id: "3VodGg" /* Are you sure you want to change your plan? Your payment method will be charged immediately... */,
        }),
      )
    ) {
      setFlag4(true);
      setText4("");
      try {
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-change-plan",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId: state,
              quantity: _,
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
          setText4(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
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
  };
  const formatPaddleAmountResult = responseData?.updateSummary?.result
    ? formatPaddleAmount(
        responseData.updateSummary.result.amount,
        responseData.updateSummary.result.currencyCode,
      )
    : "";
  const totals = responseData?.recurringTransactionDetails?.totals;
  const formatPaddleAmountResult2 = totals
    ? formatPaddleAmount(totals.total, totals.currencyCode)
    : "";
  const recurringInterval = responseData?.billingCycle
    ? (function ({ i18n, interval, count = 1 }) {
        const billingIntervalLabel = billingIntervalLabels[interval];
        if (billingIntervalLabel) {
          return i18n._(billingIntervalLabel, {
            count,
          });
        }
        if (count === 1) {
          return `every ${interval}`;
        }
        return `every ${count} ${interval}s`;
      })({
        i18n,
        interval: responseData.billingCycle.interval,
        count: responseData.billingCycle.frequency,
      })
    : "";
  const localeDateString = responseData?.nextBilledAt
    ? new Date(responseData.nextBilledAt).toLocaleDateString(i18nLocale)
    : "";
  let message = (
    <Trans
      id="UdJnCk"
      /* Result: Your payment method will be charged <0>{resultCharge}</0> now. */ values={{
        resultCharge: formatPaddleAmountResult,
      }}
      components={{
        0: <strong />,
      }}
    />
  );
  if (totals && responseData?.billingCycle && localeDateString) {
    message = (
      <Trans
        id="ObsaEi"
        /* Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurr... */ values={{
          resultCharge: formatPaddleAmountResult,
          recurringCharge: formatPaddleAmountResult2,
          recurringInterval,
          nextBilledDate: localeDateString,
        }}
        components={{
          0: <strong />,
          1: <strong />,
          2: <strong />,
        }}
      />
    );
  } else if (totals && responseData?.billingCycle) {
    message = (
      <Trans
        id="--pJcP"
        /* Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurr... */ values={{
          resultCharge: formatPaddleAmountResult,
          recurringCharge: formatPaddleAmountResult2,
          recurringInterval,
        }}
        components={{
          0: <strong />,
          1: <strong />,
        }}
      />
    );
  }
  return (
    <CloudSyncPaddleSubscriptionItem
      subscription={subscription}
      matches={matches3}
      matches2={matches2}
      i18n={i18n}
      status={status}
      setFlag={setFlag2}
      m={setText2}
      setState={setState}
      I10={callback}
      y={setState2}
      setText={setText3}
      handleThemedButtonClick={handleThemedButtonClick}
      r={isR}
      W10={items}
      currencyCode={currencyCode}
      total={total}
      handleI18nIntervalResult={handleI18nIntervalResult}
      i18nLocale={i18nLocale}
      value3={flag2}
      x={text2}
      divRef={divRef}
      filtered={filtered}
      h={state}
      setText2={setText4}
      priceId={id}
      quantity={quantity}
      _={_}
      ei2={helper2}
      matches3={matches4}
      setCount={setCount}
      el={el}
      p={isP}
      count={count}
      value8={text3}
      responseData={responseData}
      message={message}
      handleThemedButtonClick2={handleThemedButtonClick2}
      w={isW}
      C10={text4}
      d={text}
      responseDataUrl={responseDataUrl}
      setState2={setState3}
    />
  );
}
