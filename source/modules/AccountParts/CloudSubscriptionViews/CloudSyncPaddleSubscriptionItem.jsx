import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  translateSubscriptionStatus,
  formatPaddleAmount,
  planIntervalLabels,
  planIntervalPerLabels,
} from "../../Account.jsx";
import { ExternalLinkIcon } from "../../icons/ReactIconsSevenGlyphPack.jsx";
import { AppDialog } from "../../Dialog.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";

import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { MutedCaptionBlock } from "../../components/common/MutedCaptionBlock.jsx";
import { SlateSpan } from "../../components/common/SlateSpan.jsx";

import { RedSmallBlock } from "../../components/common/RedSmallBlock.jsx";
import { MediumSlateParagraph } from "../../components/common/MediumSlateParagraph.jsx";

import { QuantityStepButton } from "../../components/buttons/QuantityStepButton.jsx";
import { SubscriptionCard } from "../../components/layout/SubscriptionCard.jsx";
import { SubscriptionStatusTag } from "../../components/layout/SubscriptionStatusTag.jsx";
import {
  CancelledRow,
  CancelledSection,
  CloudSyncBillingPortalLink,
  CloudSyncSubscriptionPlanItem,
  CloudSyncSubscriptionQuantityPanel,
  CreCard,
  CurrentText,
  LoadingPreviewRow,
  PaddleTotalRow,
  PlanChangeDetailsColumn,
  PlansText,
  SelectAPlanColumn,
  SelectedQuantityText,
  TaxRow,
  UpdatePlanSection,
  UpdatedPlanColumn,
} from "./CloudSyncPaddleSubscriptionItemElements.jsx";
function formatStoragePlanPrice({ i18n, plan }) {
  const planIntervalPerLabel = planIntervalPerLabels[plan?.interval];
  return planIntervalPerLabel && plan?.unitPrice
    ? i18n._(planIntervalPerLabel, {
        price: plan.unitPrice,
      })
    : plan?.displayPrice;
}

function formatStoragePlanLabel({ i18n, plan }) {
  const planIntervalLabel = planIntervalLabels[plan?.interval];
  return planIntervalLabel && plan?.storageGB
    ? i18n._(planIntervalLabel, {
        storageGB: plan.storageGB,
      })
    : plan?.label;
}

export function CloudSyncPaddleSubscriptionItem({
  subscription,
  matches,
  isActive,
  i18n,
  status,
  setIsPlanEditorOpen,
  setStep,
  setState,
  setQuantity,
  y: setPricePreview,
  setText,
  handleThemedButtonClick,
  r: isLoading,
  subscriptionItems,
  currencyCode,
  total,
  billingIntervalLabel,
  i18nLocale,
  isPlanEditorOpen,
  x: step,
  divRef,
  filtered,
  selectedPriceID,
  setErrorMessage,
  priceId,
  quantity,
  selectedQuantity,
  changeQuantity,
  isCurrentPlanSelected,
  setCount,
  el,
  p: isPreviewLoading,
  count: minHeight,
  errorText,
  responseData,
  message,
  confirmPlanChange,
  isUpdating,
  errorMessage,
  d: updateError,
  responseDataUrl,
  setResponseDataUrl,
}) {
  return (
    <SubscriptionCard
      data-element-id="cloud-sync-paddle-subscription-item"
      data-element-key={subscription.id}
      gap="4"
    >
      <CancelledRow>
        <CancelledSection>
          {matches ? (
            <SubscriptionStatusTag fill="dot">
              <Trans id="vv7kpg" /* Cancelled */ />
            </SubscriptionStatusTag>
          ) : isActive ? (
            <SubscriptionStatusTag fill="green">
              <Trans id="F6pfE9" /* Active */ />
            </SubscriptionStatusTag>
          ) : (
            <SubscriptionStatusTag className="bg-gray-500">
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </SubscriptionStatusTag>
          )}
          <span>
            <Trans id="Ie5XDH" /* TypingMind Cloud */ />
          </span>
        </CancelledSection>
        <UpdatePlanSection>
          {isActive ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={() => {
                setIsPlanEditorOpen((wasOpen) => !wasOpen);
                setStep("select");
                setState(null);
                setQuantity(1);
                setPricePreview(null);
                setText("");
              }}
              nowrap
            >
              <Trans id="tIoZo5" /* Update plan */ />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={handleThemedButtonClick}
            disabled={isLoading}
            nowrap
          >
            {isLoading ? <LoadingSpinner /> : null}
            <span>
              <Trans id="53hao2" /* Manage Billing */ />
            </span>
          </ThemedButton>
        </UpdatePlanSection>
      </CancelledRow>
      {subscriptionItems.length > 0 ? (
        <Column gap="2">
          <PlansText>
            <Trans id="lWy5a1" /* Plans */ />
          </PlansText>
          <Column gap="1.5" textSize="sm" tone="heading">
            {subscriptionItems.map((subscriptionItem, index) => (
              <SplitRow
                align="start"
                gap="3"
                key={subscriptionItem.product?.id || index}
              >
                <Text minZero breakWords>
                  {subscriptionItem.product?.name || (
                    <Trans id="HX5SVx" /* Item */ />
                  )}
                  {subscriptionItem.quantity > 1 ? (
                    <Text tone="soft">
                      {" "}
                      {"× "}
                      {subscriptionItem.quantity}
                    </Text>
                  ) : null}
                </Text>
                <Text noShrink tabular>
                  {formatPaddleAmount(
                    Number(subscriptionItem.price?.unitPrice?.amount || 0) *
                      (subscriptionItem.quantity || 1),
                    subscriptionItem.price?.unitPrice?.currencyCode ||
                      currencyCode,
                  )}
                </Text>
              </SplitRow>
            ))}
            <PaddleTotalRow>
              <span>
                <Trans id="72c5Qo" /* Total */ />
              </span>
              <span className="tabular-nums">
                {formatPaddleAmount(total, currencyCode)}
                <Text tone="soft" weight="normal">
                  {billingIntervalLabel}
                </Text>
              </span>
            </PaddleTotalRow>
          </Column>
        </Column>
      ) : null}
      {matches && subscription?.currentBillingPeriod?.endsAt ? (
        <MutedCaptionBlock>
          <Trans id="FP9FYD" /* Subscription ends at */ />
          {":"}{" "}
          <SlateSpan>
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(
              i18nLocale,
            )}
          </SlateSpan>
        </MutedCaptionBlock>
      ) : null}
      {!matches && subscription?.nextBilledAt ? (
        <MutedCaptionBlock>
          <Trans id="nusEoP" /* Next billing date */ />
          {":"}{" "}
          <SlateSpan>
            {new Date(subscription.nextBilledAt).toLocaleString(i18nLocale)}
          </SlateSpan>
        </MutedCaptionBlock>
      ) : null}
      {isPlanEditorOpen ? (
        <SelectAPlanColumn>
          {step === "select" ? (
            <Column ref={divRef} gap="3">
              <Paragraph scale="sm" weight="medium">
                <Trans id="lS-PQK" /* Select a plan: */ />
              </Paragraph>
              <Column
                data-element-id="cloud-sync-subscription-plan-list"
                gap="2"
              >
                {filtered.map((plan) => (
                  <CloudSyncSubscriptionPlanItem
                    data-element-id="cloud-sync-subscription-plan-item"
                    data-element-key={plan.priceId}
                    className={
                      selectedPriceID === plan.priceId
                        ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
                        : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5"
                    }
                    key={plan.priceId}
                  >
                    <Row gap="3">
                      <input
                        data-element-id="cloud-sync-subscription-plan-input"
                        type="radio"
                        name={`change-plan-${subscription.id}`}
                        value={plan.priceId}
                        checked={selectedPriceID === plan.priceId}
                        onChange={() => {
                          const selectPrice = ({ priceId, quantity = 1 }) => {
                            setState(priceId);
                            setQuantity(quantity);
                            setErrorMessage("");
                            setPricePreview(null);
                            setText("");
                          };
                          return selectPrice({
                            priceId: plan.priceId,
                            quantity: plan.priceId === priceId ? quantity : 1,
                          });
                        }}
                        className="accent-blue-600 shrink-0"
                      />
                      <SplitRow grow gap="2">
                        <InlineRow scale="sm" weight="medium" gap="1.5">
                          {formatStoragePlanLabel({
                            i18n,
                            plan,
                          })}
                          {plan.priceId === priceId ? (
                            <CurrentText>
                              <Trans id="Hp1l6f" /* Current */ />
                            </CurrentText>
                          ) : null}
                        </InlineRow>
                        <Text scale="sm" tone="soft">
                          {plan.allowQuantity &&
                          selectedPriceID === plan.priceId &&
                          selectedQuantity > 1
                            ? `${plan.unitPrice} x ${selectedQuantity}`
                            : formatStoragePlanPrice({
                                i18n,
                                plan,
                              })}
                        </Text>
                      </SplitRow>
                    </Row>
                    {plan.allowQuantity && selectedPriceID === plan.priceId ? (
                      <CloudSyncSubscriptionQuantityPanel
                        data-element-id="cloud-sync-subscription-quantity-panel"
                        onClick={(event) => event.preventDefault()}
                      >
                        <Text scale="xs" tone="soft">
                          <Trans id="u9tf3r" /* Quantity: */ />
                        </Text>
                        <Row gap="2">
                          <Row gap="1">
                            <QuantityStepButton
                              data-element-id="cloud-sync-subscription-quantity-decrease-button"
                              type="button"
                              disabled={selectedQuantity <= 1}
                              onClick={() =>
                                changeQuantity(selectedQuantity - 1)
                              }
                            >
                              −
                            </QuantityStepButton>
                            <SelectedQuantityText>
                              {selectedQuantity}
                            </SelectedQuantityText>
                            <QuantityStepButton
                              data-element-id="cloud-sync-subscription-quantity-increase-button"
                              type="button"
                              disabled={selectedQuantity >= 10}
                              onClick={() =>
                                changeQuantity(selectedQuantity + 1)
                              }
                            >
                              +
                            </QuantityStepButton>
                          </Row>
                          <Text scale="xs" tone="soft">
                            ({selectedQuantity * (plan.storageGB || 1)}
                            {" GB)"}
                          </Text>
                        </Row>
                      </CloudSyncSubscriptionQuantityPanel>
                    ) : null}
                  </CloudSyncSubscriptionPlanItem>
                ))}
              </Column>
              <Row justify="end" align="none">
                <ThemedButton
                  data-element-id="cloud-sync-subscription-plan-next-button"
                  onClick={() => {
                    if (selectedPriceID && !isCurrentPlanSelected) {
                      if (divRef.current) {
                        setCount(divRef.current.offsetHeight);
                      }
                      setStep("preview");
                      el({
                        priceId: selectedPriceID,
                        quantity: selectedQuantity,
                      });
                    }
                  }}
                  disabled={!selectedPriceID || isCurrentPlanSelected}
                >
                  <Trans id="hXzOVo" /* Next */ />
                </ThemedButton>
              </Row>
            </Column>
          ) : (
            <Column
              gap="3"
              style={
                isPreviewLoading
                  ? {
                      minHeight,
                    }
                  : undefined
              }
            >
              <Paragraph scale="sm" weight="medium">
                <Trans id="aOa8yK" /* Review changes */ />
              </Paragraph>
              {isPreviewLoading ? (
                <LoadingPreviewRow>
                  <LoadingSpinner />
                  <Trans id="WdmJIX" /* Loading preview... */ />
                </LoadingPreviewRow>
              ) : null}
              {errorText ? <RedSmallBlock>{errorText}</RedSmallBlock> : null}
              {responseData ? (
                <PlanChangeDetailsColumn>
                  {responseData.immediateTransaction ? (
                    <Column gap="1" textSize="xs" tone="bodyLight">
                      <MediumSlateParagraph>
                        <Trans id="2qsVHx" /* Plan change details: */ />
                      </MediumSlateParagraph>
                      {responseData.immediateTransaction.lineItems?.map(
                        (lineItem, index) => (
                          <SplitRow key={index} align="none">
                            <span>
                              {lineItem.productName}
                              {lineItem.quantity > 1
                                ? ` x ${lineItem.quantity}`
                                : null}
                              {lineItem.proration ? (
                                <Text tone="faint">
                                  {" "}
                                  {"("}
                                  {lineItem.proration.billingPeriod ? (
                                    `${new Date(lineItem.proration.billingPeriod.startsAt).toLocaleDateString(i18nLocale)} – ${new Date(lineItem.proration.billingPeriod.endsAt).toLocaleDateString(i18nLocale)}`
                                  ) : (
                                    <Trans id="ZqIqFk" /* prorated */ />
                                  )}
                                  )
                                </Text>
                              ) : null}
                            </span>
                            <span>
                              {formatPaddleAmount(
                                lineItem.totals.total,
                                lineItem.totals.currencyCode,
                              )}
                            </span>
                          </SplitRow>
                        ),
                      )}
                    </Column>
                  ) : null}
                  {responseData.recurringTransactionDetails ? (
                    <UpdatedPlanColumn>
                      <MediumSlateParagraph>
                        <Trans id="sgT9iy" /* Updated plan: */ />
                      </MediumSlateParagraph>
                      {responseData.recurringTransactionDetails.lineItems?.map(
                        (lineItem, index) => (
                          <SplitRow key={index} align="none">
                            <span>
                              {lineItem.productName}
                              {lineItem.quantity > 1
                                ? ` x ${lineItem.quantity}`
                                : null}
                            </span>
                            <span>
                              {formatPaddleAmount(
                                lineItem.totals.subtotal,
                                lineItem.totals.currencyCode,
                              )}
                            </span>
                          </SplitRow>
                        ),
                      )}
                      {responseData.recurringTransactionDetails.totals ? (
                        <>
                          <TaxRow>
                            <span>
                              <Trans id="JpohL9" /* Tax */ />
                            </span>
                            <span>
                              {formatPaddleAmount(
                                responseData.recurringTransactionDetails.totals
                                  .tax,
                                responseData.recurringTransactionDetails.totals
                                  .currencyCode,
                              )}
                            </span>
                          </TaxRow>
                          <SplitRow weight="medium" align="none">
                            <span>
                              <Trans
                                id="aQchvP" /* Total per billing cycle */
                              />
                            </span>
                            <span>
                              {formatPaddleAmount(
                                responseData.recurringTransactionDetails.totals
                                  .total,
                                responseData.recurringTransactionDetails.totals
                                  .currencyCode,
                              )}
                            </span>
                          </SplitRow>
                        </>
                      ) : null}
                    </UpdatedPlanColumn>
                  ) : null}
                  {responseData.updateSummary ? (
                    <CreCard>
                      {responseData.updateSummary.credit ? (
                        <p>
                          <Trans
                            id="4V3XD5"
                            /* Credit for unused time on current plan: <0>{0}</0> */ values={{
                              0: formatPaddleAmount(
                                responseData.updateSummary.credit.amount,
                                responseData.updateSummary.credit.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {responseData.updateSummary.charge ? (
                        <p>
                          <Trans
                            id="oo2piC"
                            /* Charge for new plan: <0>{0}</0> */ values={{
                              0: formatPaddleAmount(
                                responseData.updateSummary.charge.amount,
                                responseData.updateSummary.charge.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {responseData.updateSummary.result ? (
                        <Paragraph weight="medium">
                          {responseData.updateSummary.result.action ===
                          "credit" ? (
                            <Trans
                              id="7pz1wv"
                              /* Result: A credit of <0>{0}</0> will be added to your account. */ values={{
                                0: formatPaddleAmount(
                                  responseData.updateSummary.result.amount,
                                  responseData.updateSummary.result
                                    .currencyCode,
                                ),
                              }}
                              components={{
                                0: <strong />,
                              }}
                            />
                          ) : (
                            message
                          )}
                        </Paragraph>
                      ) : null}
                    </CreCard>
                  ) : null}
                  <Row justify="end" gap="2" mt="2">
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-plan-back-button"
                      theme="transparent"
                      onClick={() => {
                        setStep("select");
                        setPricePreview(null);
                        setText("");
                        setErrorMessage("");
                      }}
                    >
                      <Trans id="iH8pgl" /* Back */ />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-confirm-plan-button"
                      onClick={confirmPlanChange}
                      disabled={isUpdating}
                    >
                      {isUpdating ? <LoadingSpinner /> : null}
                      <Trans id="7-Ik_w" /* Confirm change plan */ />
                    </ThemedButton>
                  </Row>
                  {errorMessage ? (
                    <RedSmallBlock>{errorMessage}</RedSmallBlock>
                  ) : null}
                </PlanChangeDetailsColumn>
              ) : null}
            </Column>
          )}
        </SelectAPlanColumn>
      ) : null}
      {updateError ? (
        <Stack textSize="sm" tone="error" textAlign="center">
          {updateError}
        </Stack>
      ) : null}
      <AppDialog
        data-element-id="cloud-sync-billing-portal-dialog"
        open={!!responseDataUrl}
        setOpen={(open) => {
          if (!open) {
            setResponseDataUrl(null);
          }
        }}
        title={CoreI18n._({
          id: "xKhPkt" /* Billing Portal Ready */,
        })}
        wide={true}
      >
        <Stack mt="3" space="4">
          <Paragraph tone="grayLight" scale="sm">
            <Trans
              id="whph3w" /* Visit the billing portal to view past invoices, update payment method, or tax ID. */
            />
          </Paragraph>
          <CloudSyncBillingPortalLink
            data-element-id="cloud-sync-billing-portal-link"
            href={responseDataUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              <Trans id="psul7F" /* Open Billing Portal */ />
            </span>
            <ExternalLinkIcon className="h-4 w-4" />
          </CloudSyncBillingPortalLink>
        </Stack>
      </AppDialog>
    </SubscriptionCard>
  );
}
