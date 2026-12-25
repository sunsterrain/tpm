import { CloudSyncPaddleSubscriptionItem } from "./CloudSyncPaddleSubscriptionItem.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  resolveI18nLocale,
  handleI18nInterval,
  formatPaddleAmount,
  billingIntervalLabels,
} from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { CLOUD_STORAGE_ADDON_OPTIONS } from "../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { useRef, useState } from "react";

function formatBillingInterval({ i18n, interval, count = 1 }) {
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
}

export function CloudSubscription({ subscription }) {
  const { i18n } = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isR, setIsR] = useState(false);
  const [text, setText] = useState("");
  const [isPlanEditorOpen, setIsPlanEditorOpen] = useState(false);
  const [step, setStep] = useState("select");
  const [selectedPriceID, setSelectedPriceID] = useState(null);
  const [isP, setIsP] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [responseData, setResponseData] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [_, setQuantity] = useState(1);
  const divRef = useRef(null);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
  const [responseDataUrl, setResponseDataUrl] = useState(null);
  const subscriptionItems = subscription?.items || [];
  const item = subscriptionItems[0] || null;
  const id = item?.price?.id;
  const quantity = item?.quantity || 1;
  const status = subscription?.status;
  const matches = subscription?.scheduledChange?.action === "cancel";
  const isActive = status === "active" && !matches;
  const isCanceled = status === "canceled" || matches;
  const filtered = CLOUD_STORAGE_ADDON_OPTIONS.filter(
    (addonOption) => addonOption.priceId,
  );
  const isCurrentPlanSelected = selectedPriceID === id && _ === quantity;
  const billingCycle = subscription?.billingCycle;
  const billingIntervalLabel = billingCycle
    ? handleI18nInterval({
        i18n,
        interval: billingCycle.interval,
        count: billingCycle.frequency,
      })
    : "";
  const total = subscriptionItems.reduce(
    (accumulator, dataEntry) =>
      accumulator +
      Number(dataEntry?.price?.unitPrice?.amount || 0) *
        (dataEntry?.quantity || 1),
    0,
  );
  const currencyCode =
    subscription?.currencyCode || item?.price?.unitPrice?.currencyCode || "USD";
  const handleThemedButtonClick = async () => {
    setIsR(true);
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
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsR(false);
        return;
      }
      if (!response.ok) {
        setText(i18n._(somethingWentWrongMessage));
        setIsR(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData?.url) {
        setText(i18n._(somethingWentWrongMessage));
        setIsR(false);
        return;
      }
      setResponseDataUrl(responseData.url);
    } catch (error) {
      setText(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsR(false);
  };
  const startCheckout = async ({ priceId, quantity }) => {
    setIsP(true);
    setErrorText("");
    setResponseData(null);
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
        setErrorText(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsP(false);
        return;
      }
      if (!response.ok) {
        setErrorText(i18n._(somethingWentWrongMessage));
        setIsP(false);
        return;
      }
      const responseData = await response.json();
      setResponseData(responseData);
    } catch (error) {
      setErrorText(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsP(false);
  };
  const changeQuantity = (nextQuantity) => {
    setQuantity(nextQuantity);
    setResponseData(null);
    setErrorText("");
  };
  const confirmPlanChange = async () => {
    if (
      selectedPriceID &&
      window.confirm(
        i18n._({
          id: "3VodGg" /* Are you sure you want to change your plan? Your payment method will be charged immediately... */,
        }),
      )
    ) {
      setIsUpdating(true);
      setErrorMessage("");
      try {
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-change-plan",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId: selectedPriceID,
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
          setErrorMessage(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(somethingWentWrongMessage),
          );
          setIsUpdating(false);
          return;
        }
        if (!response.ok) {
          setErrorMessage(i18n._(somethingWentWrongMessage));
          setIsUpdating(false);
          return;
        }
        setIsPlanEditorOpen(false);
        setSelectedPriceID(null);
        setResponseData(null);
        window.location.reload();
      } catch (error) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        console.error(error);
      }
      setIsUpdating(false);
    }
  };
  const formatPaddleAmountResult = responseData?.updateSummary?.result
    ? formatPaddleAmount(
        responseData.updateSummary.result.amount,
        responseData.updateSummary.result.currencyCode,
      )
    : "";
  const totals = responseData?.recurringTransactionDetails?.totals;
  const recurringCharge = totals
    ? formatPaddleAmount(totals.total, totals.currencyCode)
    : "";
  const recurringInterval = responseData?.billingCycle
    ? formatBillingInterval({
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
          recurringCharge,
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
          recurringCharge,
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
      matches={isCanceled}
      isActive={isActive}
      i18n={i18n}
      status={status}
      setIsPlanEditorOpen={setIsPlanEditorOpen}
      setStep={setStep}
      setState={setSelectedPriceID}
      setQuantity={setQuantity}
      y={setResponseData}
      setText={setErrorText}
      handleThemedButtonClick={handleThemedButtonClick}
      r={isR}
      subscriptionItems={subscriptionItems}
      currencyCode={currencyCode}
      total={total}
      billingIntervalLabel={billingIntervalLabel}
      i18nLocale={i18nLocale}
      isPlanEditorOpen={isPlanEditorOpen}
      x={step}
      divRef={divRef}
      filtered={filtered}
      selectedPriceID={selectedPriceID}
      setErrorMessage={setErrorMessage}
      priceId={id}
      quantity={quantity}
      selectedQuantity={_}
      changeQuantity={changeQuantity}
      isCurrentPlanSelected={isCurrentPlanSelected}
      setCount={setSelectedPlanIndex}
      el={startCheckout}
      p={isP}
      count={selectedPlanIndex}
      errorText={errorText}
      responseData={responseData}
      message={message}
      confirmPlanChange={confirmPlanChange}
      isUpdating={isUpdating}
      errorMessage={errorMessage}
      d={text}
      responseDataUrl={responseDataUrl}
      setResponseDataUrl={setResponseDataUrl}
    />
  );
}
