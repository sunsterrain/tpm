import { runSubscriptionRequest } from "./cloud-subscription/runSubscriptionRequest.ts";
import { PlanSelectionStep } from "./cloud-subscription/PlanSelectionStep.tsx";
import { PlanChangePreviewStep } from "./cloud-subscription/PlanChangePreviewStep.tsx";
import { SubscriptionPlanSummary } from "./cloud-subscription/SubscriptionPlanSummary.tsx";
import { BillingPortalDialog } from "./cloud-subscription/BillingPortalDialog.tsx";
import { PaddleSubscriptionCard } from "./PaddleSubscriptionCard.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { resolveI18nLocale, formatIntervalSuffix } from "./accountHelpers.ts";
import { CLOUD_STORAGE_ADDON_OPTIONS } from "./cloudStorageAddOns.ts";
import { useLingui } from "@lingui/react";
import { useRef, useState } from "react";

export function CloudSubscription({ subscription }: { subscription: any }) {
  const { i18n }: any = useLingui();
  const i18nLocale = resolveI18nLocale(i18n);
  const [isOpeningBillingPortal, setIsOpeningBillingPortal] = useState(false);
  const [billingPortalError, setBillingPortalError] = useState("");
  const [isPlanEditorOpen, setIsPlanEditorOpen] = useState(false);
  const [step, setStep] = useState("select");
  const [selectedPriceID, setSelectedPriceID] = useState<string | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");
  const [planChange, setPlanChange] = useState<any>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [planChangeError, setPlanChangeError] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const planSelectionRef = useRef<HTMLDivElement | null>(null);
  const [previewMinHeight, setPreviewMinHeight] = useState(0);
  const [billingPortalURL, setBillingPortalURL] = useState<any>(null);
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
    ? formatIntervalSuffix({
        i18n,
        interval: billingCycle.interval,
        count: billingCycle.frequency,
      })
    : "";
  const subscriptionTotal = subscriptionItems.reduce(
    (sum: any, subscriptionItem: any) =>
      sum +
      Number(subscriptionItem?.price?.unitPrice?.amount || 0) * (subscriptionItem?.quantity || 1),
    0,
  );
  const currencyCode = subscription?.currencyCode || item?.price?.unitPrice?.currencyCode || "USD";
  const openBillingPortal = () =>
    runSubscriptionRequest({
      i18n,
      action: "paddle-manage",
      body: { subscriptionId: subscription.id },
      setIsRunning: setIsOpeningBillingPortal,
      setErrorMessage: setBillingPortalError,
      onSuccess: async (response) => {
        const responseData = await response.json();
        if (responseData?.url) {
          setBillingPortalURL(responseData.url);
        } else {
          setBillingPortalError(i18n._(somethingWentWrongMessage));
        }
      },
    });
  const loadPlanPreview = ({ priceId, quantity }: { priceId: string; quantity: number }) => {
    setPlanChange(null);
    return runSubscriptionRequest({
      i18n,
      action: "paddle-preview",
      body: { subscriptionId: subscription.id, priceId, quantity },
      setIsRunning: setIsPreviewLoading,
      setErrorMessage: setPreviewError,
      onSuccess: async (response) => setPlanChange(await response.json()),
    });
  };
  const togglePlanEditor = () => {
    setIsPlanEditorOpen((wasOpen) => !wasOpen);
    setStep("select");
    setSelectedPriceID(null);
    setSelectedQuantity(1);
    setPlanChange(null);
    setPreviewError("");
  };
  const selectPlan = (priceId: string) => {
    setSelectedPriceID(priceId);
    setSelectedQuantity(priceId === currentPriceID ? quantity : 1);
    setPlanChangeError("");
    setPlanChange(null);
    setPreviewError("");
  };
  const changeQuantity = (nextQuantity: number) => {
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
      await runSubscriptionRequest({
        i18n,
        action: "paddle-change-plan",
        body: {
          subscriptionId: subscription.id,
          priceId: selectedPriceID,
          quantity: selectedQuantity,
        },
        setIsRunning: setIsUpdating,
        setErrorMessage: setPlanChangeError,
        onSuccess: () => {
          setIsPlanEditorOpen(false);
          setSelectedPriceID(null);
          setPlanChange(null);
          window.location.reload();
        },
      });
    }
  };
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
