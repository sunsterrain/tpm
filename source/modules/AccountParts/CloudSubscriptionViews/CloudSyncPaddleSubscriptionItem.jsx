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
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { MutedCaptionBlock } from "../../components/common/MutedCaptionBlock.jsx";
import { SlateSpan } from "../../components/common/SlateSpan.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { RedSmallBlock } from "../../components/common/RedSmallBlock.jsx";
import { MediumSlateParagraph } from "../../components/common/MediumSlateParagraph.jsx";
export function CloudSyncPaddleSubscriptionItem({
  subscription,
  matches,
  matches2,
  i18n,
  status,
  setFlag,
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
  handleI18nIntervalResult,
  i18nLocale,
  value3: isPlanEditorOpen,
  x: step,
  divRef,
  filtered: $10,
  selectedPriceID,
  setText2,
  priceId: priceId2,
  quantity,
  selectedQuantity,
  changeQuantity,
  matches3,
  setCount,
  el,
  p: isPreviewLoading,
  count,
  value8: errorText,
  responseData,
  message,
  handleThemedButtonClick2,
  isUpdating,
  errorMessage,
  d: updateError,
  responseDataUrl,
  setState2,
}) {
  return (
    <Column
      data-element-id="cloud-sync-paddle-subscription-item"
      data-element-key={subscription.id}
      rounded="lg"
      bordered
      className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/5"
      padding="4"
      gap="4"
    >
      <SplitRow className="flex-row" align="start" gap="3" wrapItems>
        <Stack
          textSize="sm"
          weight="semibold"
          layout="inline"
          align="center"
          wrapItems
          gap="2.5"
        >
          {matches ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-red-500 rounded inline-block">
              <Trans id="vv7kpg" /* Cancelled */ />
            </div>
          ) : matches2 ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-green-500 rounded inline-block">
              <Trans id="F6pfE9" /* Active */ />
            </div>
          ) : (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-gray-500 rounded inline-block">
              {translateSubscriptionStatus({
                i18n,
                status,
              })}
            </div>
          )}
          <span>
            <Trans id="Ie5XDH" /* TypingMind Cloud */ />
          </span>
        </Stack>
        <Stack noShrink layout="inline" align="center" gap="2" wrapItems>
          {matches2 ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={() => {
                setFlag((wasOpen) => !wasOpen);
                setStep("select");
                setState(null);
                setQuantity(1);
                setPricePreview(null);
                setText("");
              }}
              className="whitespace-nowrap"
            >
              <Trans id="tIoZo5" /* Update plan */ />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={handleThemedButtonClick}
            disabled={isLoading}
            className="whitespace-nowrap"
          >
            {isLoading ? <LoadingSpinner /> : null}
            <span>
              <Trans id="53hao2" /* Manage Billing */ />
            </span>
          </ThemedButton>
        </Stack>
      </SplitRow>
      {subscriptionItems.length > 0 ? (
        <Column gap="2">
          <Paragraph
            className="text-[10px]"
            weight="semibold"
            extraClassName="uppercase tracking-wider"
            tone="soft"
          >
            <Trans id="lWy5a1" /* Plans */ />
          </Paragraph>
          <Column
            gap="1.5"
            textSize="sm"
            className="text-slate-700 dark:text-slate-200"
          >
            {subscriptionItems.map((item, index) => (
              <SplitRow align="start" gap="3" key={item.product?.id || index}>
                <Text minZero className="break-words">
                  {item.product?.name || <Trans id="HX5SVx" /* Item */ />}
                  {item.quantity > 1 ? (
                    <Text tone="soft">
                      {" "}
                      {"× "}
                      {item.quantity}
                    </Text>
                  ) : null}
                </Text>
                <Text noShrink className="tabular-nums">
                  {formatPaddleAmount(
                    Number(item.price?.unitPrice?.amount || 0) *
                      (item.quantity || 1),
                    item.price?.unitPrice?.currencyCode || currencyCode,
                  )}
                </Text>
              </SplitRow>
            ))}
            <SplitRow
              mt="1"
              pt="2"
              gap="3"
              borderTop
              className="border-slate-200 dark:border-white/10"
              textSize="sm"
              weight="semibold"
              extraClassName="text-slate-900 dark:text-white"
            >
              <span>
                <Trans id="72c5Qo" /* Total */ />
              </span>
              <span className="tabular-nums">
                {formatPaddleAmount(total, currencyCode)}
                <Text tone="soft" className="font-normal">
                  {handleI18nIntervalResult}
                </Text>
              </span>
            </SplitRow>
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
        <Column
          mt="1"
          gap="3"
          pt="3"
          borderTop
          className="border-slate-200 dark:border-white/10"
        >
          {step === "select" ? (
            <Column ref={divRef} gap="3">
              <Paragraph scale="sm" weight="medium">
                <Trans id="lS-PQK" /* Select a plan: */ />
              </Paragraph>
              <Column
                data-element-id="cloud-sync-subscription-plan-list"
                gap="2"
              >
                {$10.map((plan) => (
                  <label
                    data-element-id="cloud-sync-subscription-plan-item"
                    data-element-key={plan.priceId}
                    className={joinClassNames(
                      "flex flex-col gap-2 p-3 rounded-lg border cursor-pointer transition-colors",
                      selectedPriceID === plan.priceId
                        ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
                        : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5",
                    )}
                    key={plan.priceId}
                  >
                    <Row gap="3">
                      <input
                        data-element-id="cloud-sync-subscription-plan-input"
                        type="radio"
                        name={`change-plan-${subscription.id}`}
                        value={plan.priceId}
                        checked={selectedPriceID === plan.priceId}
                        onChange={() =>
                          (({ priceId, quantity = 1 }) => {
                            setState(priceId);
                            setQuantity(quantity);
                            setText2("");
                            setPricePreview(null);
                            setText("");
                          })({
                            priceId: plan.priceId,
                            quantity: plan.priceId === priceId2 ? quantity : 1,
                          })
                        }
                        className="accent-blue-600 shrink-0"
                      />
                      <SplitRow grow gap="2">
                        <InlineRow scale="sm" weight="medium" gap="1.5">
                          {(function ({ i18n, plan }) {
                            const planIntervalLabel =
                              planIntervalLabels[plan?.interval];
                            return planIntervalLabel && plan?.storageGB
                              ? i18n._(planIntervalLabel, {
                                  storageGB: plan.storageGB,
                                })
                              : plan?.label;
                          })({
                            i18n,
                            plan,
                          })}
                          {plan.priceId === priceId2 ? (
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-500/20 px-1.5 py-0.5 rounded">
                              <Trans id="Hp1l6f" /* Current */ />
                            </span>
                          ) : null}
                        </InlineRow>
                        <Text scale="sm" tone="soft">
                          {plan.allowQuantity &&
                          selectedPriceID === plan.priceId &&
                          selectedQuantity > 1
                            ? `${plan.unitPrice} x ${selectedQuantity}`
                            : (function ({ i18n, plan }) {
                                const planIntervalPerLabel =
                                  planIntervalPerLabels[plan?.interval];
                                return planIntervalPerLabel && plan?.unitPrice
                                  ? i18n._(planIntervalPerLabel, {
                                      price: plan.unitPrice,
                                    })
                                  : plan?.displayPrice;
                              })({
                                i18n,
                                plan,
                              })}
                        </Text>
                      </SplitRow>
                    </Row>
                    {plan.allowQuantity && selectedPriceID === plan.priceId ? (
                      <SplitRow
                        data-element-id="cloud-sync-subscription-quantity-panel"
                        gap="2"
                        className="ms-7"
                        pt="1"
                        borderTop
                        extraClassName="border-slate-200 dark:border-white/10"
                        onClick={(event) => event.preventDefault()}
                      >
                        <Text scale="xs" tone="soft">
                          <Trans id="u9tf3r" /* Quantity: */ />
                        </Text>
                        <Row gap="2">
                          <Row gap="1">
                            <Button
                              data-element-id="cloud-sync-subscription-quantity-decrease-button"
                              type="button"
                              disabled={selectedQuantity <= 1}
                              onClick={() =>
                                changeQuantity(selectedQuantity - 1)
                              }
                              className="w-7 h-7"
                              rounded="md"
                              layout="rowCenter"
                              scale="sm"
                              weight="medium"
                              border
                              extraClassName="border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
                              transition="colors"
                            >
                              −
                            </Button>
                            <Text
                              className="w-8"
                              layout="center"
                              scale="sm"
                              weight="medium"
                              extraClassName="tabular-nums"
                            >
                              {selectedQuantity}
                            </Text>
                            <Button
                              data-element-id="cloud-sync-subscription-quantity-increase-button"
                              type="button"
                              disabled={selectedQuantity >= 10}
                              onClick={() =>
                                changeQuantity(selectedQuantity + 1)
                              }
                              className="w-7 h-7"
                              rounded="md"
                              layout="rowCenter"
                              scale="sm"
                              weight="medium"
                              border
                              extraClassName="border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
                              transition="colors"
                            >
                              +
                            </Button>
                          </Row>
                          <Text scale="xs" tone="soft">
                            ({selectedQuantity * (plan.storageGB || 1)}
                            {" GB)"}
                          </Text>
                        </Row>
                      </SplitRow>
                    ) : null}
                  </label>
                ))}
              </Column>
              <Row justify="end" align="none">
                <ThemedButton
                  data-element-id="cloud-sync-subscription-plan-next-button"
                  onClick={() => {
                    if (selectedPriceID && !matches3) {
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
                  disabled={!selectedPriceID || matches3}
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
                      minHeight: count,
                    }
                  : undefined
              }
            >
              <Paragraph scale="sm" weight="medium">
                <Trans id="aOa8yK" /* Review changes */ />
              </Paragraph>
              {isPreviewLoading ? (
                <CenteredRow
                  grow
                  gap="2"
                  textSize="xs"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <LoadingSpinner />
                  <Trans id="WdmJIX" /* Loading preview... */ />
                </CenteredRow>
              ) : null}
              {errorText ? <RedSmallBlock>{errorText}</RedSmallBlock> : null}
              {responseData ? (
                <Column
                  gap="2"
                  padding="3"
                  rounded="lg"
                  className="bg-slate-50 dark:bg-white/5"
                  textSize="sm"
                >
                  {responseData.immediateTransaction ? (
                    <Column
                      gap="1"
                      textSize="xs"
                      className="text-slate-600 dark:text-slate-300"
                    >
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
                    <Column
                      gap="1"
                      textSize="xs"
                      className="text-slate-600 dark:text-slate-300"
                      borderTop
                      extraClassName="border-slate-200 dark:border-white/10"
                      pt="2"
                      mt="1"
                    >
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
                          <SplitRow
                            borderTop
                            className="border-slate-200 dark:border-white/10"
                            pt="1"
                            mt="1"
                            align="none"
                          >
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
                          </SplitRow>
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
                    </Column>
                  ) : null}
                  {responseData.updateSummary ? (
                    <div className="text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1 space-y-1">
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
                    </div>
                  ) : null}
                  <Row justify="end" gap="2" mt="2">
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-plan-back-button"
                      theme="transparent"
                      onClick={() => {
                        setStep("select");
                        setPricePreview(null);
                        setText("");
                        setText2("");
                      }}
                    >
                      <Trans id="iH8pgl" /* Back */ />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-confirm-plan-button"
                      onClick={handleThemedButtonClick2}
                      disabled={isUpdating}
                    >
                      {isUpdating ? <LoadingSpinner /> : null}
                      <Trans id="7-Ik_w" /* Confirm change plan */ />
                    </ThemedButton>
                  </Row>
                  {errorMessage ? (
                    <RedSmallBlock>{errorMessage}</RedSmallBlock>
                  ) : null}
                </Column>
              ) : null}
            </Column>
          )}
        </Column>
      ) : null}
      {updateError ? (
        <Stack textSize="sm" className="text-red-500" textAlign="center">
          {updateError}
        </Stack>
      ) : null}
      <AppDialog
        data-element-id="cloud-sync-billing-portal-dialog"
        open={!!responseDataUrl}
        setOpen={(open) => {
          if (!open) {
            setState2(null);
          }
        }}
        title={CoreI18n._({
          id: "xKhPkt" /* Billing Portal Ready */,
        })}
        wide={true}
      >
        <Stack mt="3" space="4">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <Trans
              id="whph3w" /* Visit the billing portal to view past invoices, update payment method, or tax ID. */
            />
          </p>
          <a
            data-element-id="cloud-sync-billing-portal-link"
            href={responseDataUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 px-4 py-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <span>
              <Trans id="psul7F" /* Open Billing Portal */ />
            </span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </Stack>
      </AppDialog>
    </Column>
  );
}
