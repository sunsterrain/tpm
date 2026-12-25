import { PlanSelectionStep } from "./cloud-subscription/PlanSelectionStep.jsx";
import { PlanChangePreviewStep } from "./cloud-subscription/PlanChangePreviewStep.jsx";
import { SubscriptionPlanSummary } from "./cloud-subscription/SubscriptionPlanSummary.jsx";
import { BillingPortalDialog } from "./cloud-subscription/BillingPortalDialog.jsx";
import { PaddleSubscriptionCard } from "./PaddleSubscriptionCard.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  resolveI18nLocale,
  handleI18nInterval,
  formatPaddleAmount,
  billingIntervalLabels,
} from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { CLOUD_STORAGE_ADDON_OPTIONS } from "./cloudStorageAddOns.js";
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
  const [isOpeningBillingPortal, setIsOpeningBillingPortal] = useState(false);
  const [billingPortalError, setBillingPortalError] = useState("");
  const [isPlanEditorOpen, setIsPlanEditorOpen] = useState(false);
  const [step, setStep] = useState("select");
  const [selectedPriceID, setSelectedPriceID] = useState(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [planChange, setPlanChange] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [planChangeError, setPlanChangeError] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const planSelectionRef = useRef(null);
  const [previewMinHeight, setPreviewMinHeight] = useState(0);
  const [billingPortalURL, setBillingPortalURL] = useState(null);
  const subscriptionItems = subscription?.items || [];
  const item = subscriptionItems[0] || null;
  const currentPriceID = item?.price?.id;
  const quantity = item?.quantity || 1;
  const subscriptionStatus = subscription?.status;
  const isScheduledToCancel = subscription?.scheduledChange?.action === "cancel";
  const isActive = subscriptionStatus === "active" && !isScheduledToCancel;
  const isCanceled = subscriptionStatus === "canceled" || isScheduledToCancel;
  const availablePlans = CLOUD_STORAGE_ADDON_OPTIONS.filter((plan) => plan.priceId);
  const isCurrentPlanSelected = selectedPriceID === currentPriceID && selectedQuantity === quantity;
  const billingCycle = subscription?.billingCycle;
  const billingIntervalLabel = billingCycle
    ? handleI18nInterval({
        i18n,
        interval: billingCycle.interval,
        count: billingCycle.frequency,
      })
    : "";
  const subscriptionTotal = subscriptionItems.reduce(
    (sum, subscriptionItem) =>
      sum +
      Number(subscriptionItem?.price?.unitPrice?.amount || 0) * (subscriptionItem?.quantity || 1),
    0,
  );
  const currencyCode = subscription?.currencyCode || item?.price?.unitPrice?.currencyCode || "USD";
  const openBillingPortal = async () => {
    setIsOpeningBillingPortal(true);
    setBillingPortalError("");
    try {
      const response = await fetch(resolveApiOrigin() + "/api/cloud/subscriptions/paddle-manage", {
        body: JSON.stringify({
          subscriptionId: subscription.id,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        method: "POST",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setBillingPortalError(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsOpeningBillingPortal(false);
        return;
      }
      if (!response.ok) {
        setBillingPortalError(i18n._(somethingWentWrongMessage));
        setIsOpeningBillingPortal(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData?.url) {
        setBillingPortalError(i18n._(somethingWentWrongMessage));
        setIsOpeningBillingPortal(false);
        return;
      }
      setBillingPortalURL(responseData.url);
    } catch (error) {
      setBillingPortalError(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsOpeningBillingPortal(false);
  };
  const loadPlanPreview = async ({ priceId, quantity }) => {
    setIsPreviewLoading(true);
    setPreviewError("");
    setPlanChange(null);
    try {
      const response = await fetch(resolveApiOrigin() + "/api/cloud/subscriptions/paddle-preview", {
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
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setPreviewError(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsPreviewLoading(false);
        return;
      }
      if (!response.ok) {
        setPreviewError(i18n._(somethingWentWrongMessage));
        setIsPreviewLoading(false);
        return;
      }
      setPlanChange(await response.json());
    } catch (error) {
      setPreviewError(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsPreviewLoading(false);
  };
  const togglePlanEditor = () => {
    setIsPlanEditorOpen((wasOpen) => !wasOpen);
    setStep("select");
    setSelectedPriceID(null);
    setSelectedQuantity(1);
    setPlanChange(null);
    setPreviewError("");
  };
  const selectPlan = (priceId) => {
    setSelectedPriceID(priceId);
    setSelectedQuantity(priceId === currentPriceID ? quantity : 1);
    setPlanChangeError("");
    setPlanChange(null);
    setPreviewError("");
  };
  const changeQuantity = (nextQuantity) => {
    setSelectedQuantity(nextQuantity);
    setPlanChange(null);
    setPreviewError("");
  };
  const previewSelectedPlan = () => {
    if (selectedPriceID && !isCurrentPlanSelected) {
      if (planSelectionRef.current) {
        setPreviewMinHeight(planSelectionRef.current.offsetHeight);
      }
      setStep("preview");
      loadPlanPreview({
        priceId: selectedPriceID,
        quantity: selectedQuantity,
      });
    }
  };
  const returnToPlanSelection = () => {
    setStep("select");
    setPlanChange(null);
    setPreviewError("");
    setPlanChangeError("");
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
      setPlanChangeError("");
      try {
        const response = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-change-plan",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId: selectedPriceID,
              quantity: selectedQuantity,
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
          setPlanChangeError(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(somethingWentWrongMessage),
          );
          setIsUpdating(false);
          return;
        }
        if (!response.ok) {
          setPlanChangeError(i18n._(somethingWentWrongMessage));
          setIsUpdating(false);
          return;
        }
        setIsPlanEditorOpen(false);
        setSelectedPriceID(null);
        setPlanChange(null);
        window.location.reload();
      } catch (error) {
        setPlanChangeError(i18n._(somethingWentWrongMessage));
        console.error(error);
      }
      setIsUpdating(false);
    }
  };
  const resultCharge = planChange?.updateSummary?.result
    ? formatPaddleAmount(
        planChange.updateSummary.result.amount,
        planChange.updateSummary.result.currencyCode,
      )
    : "";
  const totals = planChange?.recurringTransactionDetails?.totals;
  const recurringCharge = totals ? formatPaddleAmount(totals.total, totals.currencyCode) : "";
  const recurringInterval = planChange?.billingCycle
    ? formatBillingInterval({
        i18n,
        interval: planChange.billingCycle.interval,
        count: planChange.billingCycle.frequency,
      })
    : "";
  const nextBilledDate = planChange?.nextBilledAt
    ? new Date(planChange.nextBilledAt).toLocaleDateString(i18nLocale)
    : "";
  let resultSummary = (
    <Trans
      id="UdJnCk"
      /* Result: Your payment method will be charged <0>{resultCharge}</0> now. */ values={{
        resultCharge,
      }}
      components={{
        0: <strong />,
      }}
    />
  );
  if (totals && planChange?.billingCycle && nextBilledDate) {
    resultSummary = (
      <Trans
        id="ObsaEi"
        /* Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurr... */ values={{
          resultCharge,
          recurringCharge,
          recurringInterval,
          nextBilledDate,
        }}
        components={{
          0: <strong />,
          1: <strong />,
          2: <strong />,
        }}
      />
    );
  } else if (totals && planChange?.billingCycle) {
    resultSummary = (
      <Trans
        id="--pJcP"
        /* Result: Your payment method will be charged <0>{resultCharge}</0> now, and then <1>{recurr... */ values={{
          resultCharge,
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
    <PaddleSubscriptionCard
      subscription={subscription}
      isCancelled={isCanceled}
      isActive={isActive}
      i18n={i18n}
      i18nLocale={i18nLocale}
      subscriptionStatus={subscriptionStatus}
      onTogglePlanEditor={togglePlanEditor}
      onManageBilling={openBillingPortal}
      isOpeningBillingPortal={isOpeningBillingPortal}
      billingPortalError={billingPortalError}
      planSummary={
        subscriptionItems.length > 0 ? (
          <SubscriptionPlanSummary
            subscriptionItems={subscriptionItems}
            currencyCode={currencyCode}
            subscriptionTotal={subscriptionTotal}
            billingIntervalLabel={billingIntervalLabel}
          />
        ) : null
      }
      planEditor={
        !isPlanEditorOpen ? null : step === "select" ? (
          <PlanSelectionStep
            containerRef={planSelectionRef}
            availablePlans={availablePlans}
            selectedPriceID={selectedPriceID}
            subscription={subscription}
            onSelectPlan={selectPlan}
            currentPriceID={currentPriceID}
            i18n={i18n}
            selectedQuantity={selectedQuantity}
            changeQuantity={changeQuantity}
            isCurrentPlanSelected={isCurrentPlanSelected}
            onNext={previewSelectedPlan}
          />
        ) : (
          <PlanChangePreviewStep
            isPreviewLoading={isPreviewLoading}
            minHeight={previewMinHeight}
            previewError={previewError}
            planChange={planChange}
            i18nLocale={i18nLocale}
            resultSummary={resultSummary}
            onBack={returnToPlanSelection}
            confirmPlanChange={confirmPlanChange}
            isUpdating={isUpdating}
            planChangeError={planChangeError}
          />
        )
      }
      billingPortalDialog={
        <BillingPortalDialog
          billingPortalURL={billingPortalURL}
          setBillingPortalURL={setBillingPortalURL}
        />
      }
    />
  );
}
