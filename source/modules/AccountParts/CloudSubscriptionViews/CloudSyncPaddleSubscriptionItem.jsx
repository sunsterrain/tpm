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
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { MutedCaptionBlock } from "../../components/common/MutedCaptionBlock.jsx";
import { SlateSpan } from "../../components/common/SlateSpan.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { RedSmallBlock } from "../../components/common/RedSmallBlock.jsx";
import { MediumSlateParagraph } from "../../components/common/MediumSlateParagraph.jsx";
export function CloudSyncPaddleSubscriptionItem({
  subscription,
  Q: Q10,
  V: V10,
  i18n,
  K: K10,
  u: callback,
  m: callback2,
  f: callback3,
  I: I10,
  y: callback4,
  j: callback5,
  ea: ea2,
  r: value,
  W: W10,
  es: es2,
  ee: ee2,
  X: X10,
  i: value2,
  c: value3,
  x: value4,
  divRef,
  $: $10,
  h: value5,
  O: O10,
  q: value6,
  F: F10,
  _,
  ei: ei2,
  J: J10,
  H: H10,
  el,
  p: value7,
  B: B10,
  g: value8,
  v: value9,
  em: em2,
  en: en2,
  w: value10,
  C: C10,
  d: value11,
  U: U10,
  z: callback6,
}) {
  return (
    <Stack
      data-element-id="cloud-sync-paddle-subscription-item"
      data-element-key={subscription.id}
      rounded="lg"
      bordered
      className="border-slate-200 dark:border-white/10 bg-white dark:bg-white/5"
      padding="4"
      layout="column"
      gap="4"
    >
      <Stack
        layout="row"
        className="flex-row"
        align="start"
        justify="between"
        gap="3"
        wrapItems
      >
        <Stack
          textSize="sm"
          weight="semibold"
          layout="inline"
          align="center"
          wrapItems
          gap="2.5"
        >
          {Q10 ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-red-500 rounded inline-block">
              <Trans id="vv7kpg" />
            </div>
          ) : V10 ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-green-500 rounded inline-block">
              <Trans id="F6pfE9" />
            </div>
          ) : (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-gray-500 rounded inline-block">
              {translateSubscriptionStatus({
                i18n,
                status: K10,
              })}
            </div>
          )}
          <span>
            <Trans id="Ie5XDH" />
          </span>
        </Stack>
        <Stack noShrink layout="inline" align="center" gap="2" wrapItems>
          {V10 ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={() => {
                callback((value12) => !value12);
                callback2("select");
                callback3(null);
                I10(1);
                callback4(null);
                callback5("");
              }}
              className="whitespace-nowrap"
            >
              <Trans id="tIoZo5" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={ea2}
            disabled={value}
            className="whitespace-nowrap"
          >
            {value ? <LoadingSpinner /> : null}
            <span>
              <Trans id="53hao2" />
            </span>
          </ThemedButton>
        </Stack>
      </Stack>
      {W10.length > 0 ? (
        <Stack layout="column" gap="2">
          <Text
            as="p"
            className="text-[10px]"
            weight="semibold"
            extraClassName="uppercase tracking-wider"
            tone="soft"
          >
            <Trans id="lWy5a1" />
          </Text>
          <Stack
            layout="column"
            gap="1.5"
            textSize="sm"
            className="text-slate-700 dark:text-slate-200"
          >
            {W10.map((item, index) => (
              <Stack
                layout="row"
                align="start"
                justify="between"
                gap="3"
                key={item.product?.id || index}
              >
                <Text minZero className="break-words">
                  {item.product?.name || <Trans id="HX5SVx" />}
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
                    item.price?.unitPrice?.currencyCode || es2,
                  )}
                </Text>
              </Stack>
            ))}
            <Stack
              mt="1"
              pt="2"
              layout="row"
              align="center"
              justify="between"
              gap="3"
              borderTop
              className="border-slate-200 dark:border-white/10"
              textSize="sm"
              weight="semibold"
              extraClassName="text-slate-900 dark:text-white"
            >
              <span>
                <Trans id="72c5Qo" />
              </span>
              <span className="tabular-nums">
                {formatPaddleAmount(ee2, es2)}
                <Text tone="soft" className="font-normal">
                  {X10}
                </Text>
              </span>
            </Stack>
          </Stack>
        </Stack>
      ) : null}
      {Q10 && subscription?.currentBillingPeriod?.endsAt ? (
        <MutedCaptionBlock>
          <Trans id="FP9FYD" />
          {":"}{" "}
          <SlateSpan>
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(
              value2,
            )}
          </SlateSpan>
        </MutedCaptionBlock>
      ) : null}
      {!Q10 && subscription?.nextBilledAt ? (
        <MutedCaptionBlock>
          <Trans id="nusEoP" />
          {":"}{" "}
          <SlateSpan>
            {new Date(subscription.nextBilledAt).toLocaleString(value2)}
          </SlateSpan>
        </MutedCaptionBlock>
      ) : null}
      {value3 ? (
        <Stack
          mt="1"
          layout="column"
          gap="3"
          pt="3"
          borderTop
          className="border-slate-200 dark:border-white/10"
        >
          {value4 === "select" ? (
            <Stack ref={divRef} layout="column" gap="3">
              <Text as="p" scale="sm" weight="medium">
                <Trans id="lS-PQK" />
              </Text>
              <Stack
                data-element-id="cloud-sync-subscription-plan-list"
                layout="column"
                gap="2"
              >
                {$10.map((item) => (
                  <label
                    data-element-id="cloud-sync-subscription-plan-item"
                    data-element-key={item.priceId}
                    className={joinClassNames(
                      "flex flex-col gap-2 p-3 rounded-lg border cursor-pointer transition-colors",
                      value5 === item.priceId
                        ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
                        : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5",
                    )}
                    key={item.priceId}
                  >
                    <Stack layout="row" align="center" gap="3">
                      <input
                        data-element-id="cloud-sync-subscription-plan-input"
                        type="radio"
                        name={`change-plan-${subscription.id}`}
                        value={item.priceId}
                        checked={value5 === item.priceId}
                        onChange={() =>
                          (({ priceId, quantity = 1 }) => {
                            callback3(priceId);
                            I10(quantity);
                            O10("");
                            callback4(null);
                            callback5("");
                          })({
                            priceId: item.priceId,
                            quantity: item.priceId === value6 ? F10 : 1,
                          })
                        }
                        className="accent-blue-600 shrink-0"
                      />
                      <Stack
                        layout="row"
                        grow
                        align="center"
                        justify="between"
                        gap="2"
                      >
                        <Text scale="sm" weight="medium" layout="row" gap="1.5">
                          {(function ({ i18n: i18n2, plan }) {
                            let planIntervalLabel =
                              planIntervalLabels[plan?.interval];
                            return planIntervalLabel && plan?.storageGB
                              ? i18n2._(planIntervalLabel, {
                                  storageGB: plan.storageGB,
                                })
                              : plan?.label;
                          })({
                            i18n,
                            plan: item,
                          })}
                          {item.priceId === value6 ? (
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-500/20 px-1.5 py-0.5 rounded">
                              <Trans id="Hp1l6f" />
                            </span>
                          ) : null}
                        </Text>
                        <Text scale="sm" tone="soft">
                          {item.allowQuantity &&
                          value5 === item.priceId &&
                          _ > 1
                            ? `${item.unitPrice} x ${_}`
                            : (function ({ i18n: i18n2, plan }) {
                                let planIntervalPerLabel =
                                  planIntervalPerLabels[plan?.interval];
                                return planIntervalPerLabel && plan?.unitPrice
                                  ? i18n2._(planIntervalPerLabel, {
                                      price: plan.unitPrice,
                                    })
                                  : plan?.displayPrice;
                              })({
                                i18n,
                                plan: item,
                              })}
                        </Text>
                      </Stack>
                    </Stack>
                    {item.allowQuantity && value5 === item.priceId ? (
                      <Stack
                        data-element-id="cloud-sync-subscription-quantity-panel"
                        layout="row"
                        align="center"
                        justify="between"
                        gap="2"
                        className="ms-7"
                        pt="1"
                        borderTop
                        extraClassName="border-slate-200 dark:border-white/10"
                        onClick={(event) => event.preventDefault()}
                      >
                        <Text scale="xs" tone="soft">
                          <Trans id="u9tf3r" />
                        </Text>
                        <Stack layout="row" align="center" gap="2">
                          <Stack layout="row" align="center" gap="1">
                            <Button
                              data-element-id="cloud-sync-subscription-quantity-decrease-button"
                              type="button"
                              disabled={_ <= 1}
                              onClick={() => ei2(_ - 1)}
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
                              {_}
                            </Text>
                            <Button
                              data-element-id="cloud-sync-subscription-quantity-increase-button"
                              type="button"
                              disabled={_ >= 10}
                              onClick={() => ei2(_ + 1)}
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
                          </Stack>
                          <Text scale="xs" tone="soft">
                            ({_ * (item.storageGB || 1)}
                            {" GB)"}
                          </Text>
                        </Stack>
                      </Stack>
                    ) : null}
                  </label>
                ))}
              </Stack>
              <Stack layout="row" justify="end">
                <ThemedButton
                  data-element-id="cloud-sync-subscription-plan-next-button"
                  onClick={() => {
                    if (value5 && !J10) {
                      divRef.current && H10(divRef.current.offsetHeight);
                      callback2("preview");
                      el({
                        priceId: value5,
                        quantity: _,
                      });
                    }
                  }}
                  disabled={!value5 || J10}
                >
                  <Trans id="hXzOVo" />
                </ThemedButton>
              </Stack>
            </Stack>
          ) : (
            <Stack
              layout="column"
              gap="3"
              style={
                value7
                  ? {
                      minHeight: B10,
                    }
                  : undefined
              }
            >
              <Text as="p" scale="sm" weight="medium">
                <Trans id="aOa8yK" />
              </Text>
              {value7 ? (
                <Stack
                  grow
                  layout="row"
                  align="center"
                  justify="center"
                  gap="2"
                  textSize="xs"
                  className="text-slate-500 dark:text-slate-400"
                >
                  <LoadingSpinner />
                  <Trans id="WdmJIX" />
                </Stack>
              ) : null}
              {value8 ? <RedSmallBlock>{value8}</RedSmallBlock> : null}
              {value9 ? (
                <Stack
                  layout="column"
                  gap="2"
                  padding="3"
                  rounded="lg"
                  className="bg-slate-50 dark:bg-white/5"
                  textSize="sm"
                >
                  {value9.immediateTransaction ? (
                    <Stack
                      layout="column"
                      gap="1"
                      textSize="xs"
                      className="text-slate-600 dark:text-slate-300"
                    >
                      <MediumSlateParagraph>
                        <Trans id="2qsVHx" />
                      </MediumSlateParagraph>
                      {value9.immediateTransaction.lineItems?.map(
                        (lineItem, index) => (
                          <Stack layout="row" justify="between" key={index}>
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
                                    `${new Date(lineItem.proration.billingPeriod.startsAt).toLocaleDateString(value2)} – ${new Date(lineItem.proration.billingPeriod.endsAt).toLocaleDateString(value2)}`
                                  ) : (
                                    <Trans id="ZqIqFk" />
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
                          </Stack>
                        ),
                      )}
                    </Stack>
                  ) : null}
                  {value9.recurringTransactionDetails ? (
                    <Stack
                      layout="column"
                      gap="1"
                      textSize="xs"
                      className="text-slate-600 dark:text-slate-300"
                      borderTop
                      extraClassName="border-slate-200 dark:border-white/10"
                      pt="2"
                      mt="1"
                    >
                      <MediumSlateParagraph>
                        <Trans id="sgT9iy" />
                      </MediumSlateParagraph>
                      {value9.recurringTransactionDetails.lineItems?.map(
                        (lineItem, index) => (
                          <Stack layout="row" justify="between" key={index}>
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
                          </Stack>
                        ),
                      )}
                      {value9.recurringTransactionDetails.totals ? (
                        <ReactJsxRuntime.Fragment>
                          <Stack
                            layout="row"
                            justify="between"
                            borderTop
                            className="border-slate-200 dark:border-white/10"
                            pt="1"
                            mt="1"
                          >
                            <span>
                              <Trans id="JpohL9" />
                            </span>
                            <span>
                              {formatPaddleAmount(
                                value9.recurringTransactionDetails.totals.tax,
                                value9.recurringTransactionDetails.totals
                                  .currencyCode,
                              )}
                            </span>
                          </Stack>
                          <Stack layout="row" justify="between" weight="medium">
                            <span>
                              <Trans id="aQchvP" />
                            </span>
                            <span>
                              {formatPaddleAmount(
                                value9.recurringTransactionDetails.totals.total,
                                value9.recurringTransactionDetails.totals
                                  .currencyCode,
                              )}
                            </span>
                          </Stack>
                        </ReactJsxRuntime.Fragment>
                      ) : null}
                    </Stack>
                  ) : null}
                  {value9.updateSummary ? (
                    <div className="text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1 space-y-1">
                      {value9.updateSummary.credit ? (
                        <p>
                          <Trans
                            id="4V3XD5"
                            values={{
                              0: formatPaddleAmount(
                                value9.updateSummary.credit.amount,
                                value9.updateSummary.credit.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {value9.updateSummary.charge ? (
                        <p>
                          <Trans
                            id="oo2piC"
                            values={{
                              0: formatPaddleAmount(
                                value9.updateSummary.charge.amount,
                                value9.updateSummary.charge.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {value9.updateSummary.result ? (
                        <Text as="p" weight="medium">
                          {value9.updateSummary.result.action === "credit" ? (
                            <Trans
                              id="7pz1wv"
                              values={{
                                0: formatPaddleAmount(
                                  value9.updateSummary.result.amount,
                                  value9.updateSummary.result.currencyCode,
                                ),
                              }}
                              components={{
                                0: <strong />,
                              }}
                            />
                          ) : (
                            em2
                          )}
                        </Text>
                      ) : null}
                    </div>
                  ) : null}
                  <Stack
                    layout="row"
                    align="center"
                    justify="end"
                    gap="2"
                    mt="2"
                  >
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-plan-back-button"
                      theme="transparent"
                      onClick={() => {
                        callback2("select");
                        callback4(null);
                        callback5("");
                        O10("");
                      }}
                    >
                      <Trans id="iH8pgl" />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-confirm-plan-button"
                      onClick={en2}
                      disabled={value10}
                    >
                      {value10 ? <LoadingSpinner /> : null}
                      <Trans id="7-Ik_w" />
                    </ThemedButton>
                  </Stack>
                  {C10 ? <RedSmallBlock>{C10}</RedSmallBlock> : null}
                </Stack>
              ) : null}
            </Stack>
          )}
        </Stack>
      ) : null}
      {value11 ? (
        <Stack textSize="sm" className="text-red-500" textAlign="center">
          {value11}
        </Stack>
      ) : null}
      <AppDialog
        data-element-id="cloud-sync-billing-portal-dialog"
        open={!!U10}
        setOpen={(value12) => {
          value12 || callback6(null);
        }}
        title={CoreI18n._({
          id: "xKhPkt",
        })}
        wide={true}
      >
        <Stack mt="3" space="4">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <Trans id="whph3w" />
          </p>
          <a
            data-element-id="cloud-sync-billing-portal-link"
            href={U10 || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 px-4 py-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <span>
              <Trans id="psul7F" />
            </span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </Stack>
      </AppDialog>
    </Stack>
  );
}
