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
import { CloudSyncPaddleSubscriptionItem } from "../../components/layout/CloudSyncPaddleSubscriptionItem.jsx";
import { Column2, Column3 } from "../../components/layout/Column.jsx";
import {
  MutedCaptionBlock,
  MutedCaptionText,
} from "../../components/text/Muted.jsx";
import { Row1, Row2, Row3 } from "../../components/layout/Row.jsx";
import { CloudSyncSubscriptionPlanInput } from "../../components/forms/CloudSyncSubscriptionPlanInput.jsx";
import { CloudSyncSubscriptionQuantityPanel } from "../../components/layout/CloudSyncSubscriptionQuantityPanel.jsx";
import { CloudSyncSubscriptionQuantityDecreaseButton } from "../../components/buttons/CloudSyncSubscriptionQuantityDecreaseButton.jsx";
import { CloudSyncSubscriptionQuantityIncreaseButton } from "../../components/buttons/CloudSyncSubscriptionQuantityIncreaseButton.jsx";
import { FaintSlateText } from "../../components/text/Text.jsx";
import { CloudSyncBillingPortalLink } from "../../components/links/CloudSyncBillingPortalLink.jsx";
export function renderCloudSyncPaddleSubscriptionItem({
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
    <CloudSyncPaddleSubscriptionItem data-element-key={subscription.id}>
      <div className="flex flex-row items-start justify-between gap-3 flex-wrap">
        <div className="text-sm font-semibold inline-flex items-center flex-wrap gap-2.5">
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
        </div>
        <div className="shrink-0 inline-flex items-center gap-2 flex-wrap">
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
        </div>
      </div>
      {W10.length > 0 ? (
        <Column2>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Trans id="lWy5a1" />
          </p>
          <div className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-slate-200">
            {W10.map((item, index) => (
              <div
                className="flex items-start justify-between gap-3"
                key={item.product?.id || index}
              >
                <span className="min-w-0 break-words">
                  {item.product?.name || <Trans id="HX5SVx" />}
                  {item.quantity > 1 ? (
                    <span className="text-slate-500 dark:text-slate-400">
                      {" "}
                      {"× "}
                      {item.quantity}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 tabular-nums">
                  {formatPaddleAmount(
                    Number(item.price?.unitPrice?.amount || 0) *
                      (item.quantity || 1),
                    item.price?.unitPrice?.currencyCode || es2,
                  )}
                </span>
              </div>
            ))}
            <div className="mt-1 pt-2 flex items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white">
              <span>
                <Trans id="72c5Qo" />
              </span>
              <span className="tabular-nums">
                {formatPaddleAmount(ee2, es2)}
                <span className="text-slate-500 dark:text-slate-400 font-normal">
                  {X10}
                </span>
              </span>
            </div>
          </div>
        </Column2>
      ) : null}
      {Q10 && subscription?.currentBillingPeriod?.endsAt ? (
        <MutedCaptionBlock>
          <Trans id="FP9FYD" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(
              value2,
            )}
          </span>
        </MutedCaptionBlock>
      ) : null}
      {!Q10 && subscription?.nextBilledAt ? (
        <MutedCaptionBlock>
          <Trans id="nusEoP" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.nextBilledAt).toLocaleString(value2)}
          </span>
        </MutedCaptionBlock>
      ) : null}
      {value3 ? (
        <div className="mt-1 flex flex-col gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
          {"select" === value4 ? (
            <Column3 ref={divRef}>
              <p className="text-sm font-medium">
                <Trans id="lS-PQK" />
              </p>
              <Column2 data-element-id="cloud-sync-subscription-plan-list">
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
                    <Row3>
                      <CloudSyncSubscriptionPlanInput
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
                      />
                      <div className="flex flex-1 items-center justify-between gap-2">
                        <span className="text-sm font-medium flex items-center gap-1.5">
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
                        </span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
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
                        </span>
                      </div>
                    </Row3>
                    {item.allowQuantity && value5 === item.priceId ? (
                      <CloudSyncSubscriptionQuantityPanel
                        onClick={(event) => event.preventDefault()}
                      >
                        <MutedCaptionText>
                          <Trans id="u9tf3r" />
                        </MutedCaptionText>
                        <Row2>
                          <Row1>
                            <CloudSyncSubscriptionQuantityDecreaseButton
                              type="button"
                              disabled={_ <= 1}
                              onClick={() => ei2(_ - 1)}
                            >
                              −
                            </CloudSyncSubscriptionQuantityDecreaseButton>
                            <span className="w-8 text-center text-sm font-medium tabular-nums">
                              {_}
                            </span>
                            <CloudSyncSubscriptionQuantityIncreaseButton
                              type="button"
                              disabled={_ >= 10}
                              onClick={() => ei2(_ + 1)}
                            >
                              +
                            </CloudSyncSubscriptionQuantityIncreaseButton>
                          </Row1>
                          <MutedCaptionText>
                            ({_ * (item.storageGB || 1)}
                            {" GB)"}
                          </MutedCaptionText>
                        </Row2>
                      </CloudSyncSubscriptionQuantityPanel>
                    ) : null}
                  </label>
                ))}
              </Column2>
              <div className="flex justify-end">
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
              </div>
            </Column3>
          ) : (
            <Column3
              style={
                value7
                  ? {
                      minHeight: B10,
                    }
                  : void 0
              }
            >
              <p className="text-sm font-medium">
                <Trans id="aOa8yK" />
              </p>
              {value7 ? (
                <div className="flex-1 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <LoadingSpinner />
                  <Trans id="WdmJIX" />
                </div>
              ) : null}
              {value8 ? (
                <div className="text-sm text-red-500">{value8}</div>
              ) : null}
              {value9 ? (
                <div className="flex flex-col gap-2 p-3 rounded-lg bg-slate-50 dark:bg-white/5 text-sm">
                  {value9.immediateTransaction ? (
                    <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        <Trans id="2qsVHx" />
                      </p>
                      {value9.immediateTransaction.lineItems?.map(
                        (value12, value13) => (
                          <div className="flex justify-between" key={value13}>
                            <span>
                              {value12.productName}
                              {value12.quantity > 1
                                ? ` x ${value12.quantity}`
                                : null}
                              {value12.proration ? (
                                <FaintSlateText>
                                  {" "}
                                  {"("}
                                  {value12.proration.billingPeriod ? (
                                    `${new Date(value12.proration.billingPeriod.startsAt).toLocaleDateString(value2)} – ${new Date(value12.proration.billingPeriod.endsAt).toLocaleDateString(value2)}`
                                  ) : (
                                    <Trans id="ZqIqFk" />
                                  )}
                                  )
                                </FaintSlateText>
                              ) : null}
                            </span>
                            <span>
                              {formatPaddleAmount(
                                value12.totals.total,
                                value12.totals.currencyCode,
                              )}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  ) : null}
                  {value9.recurringTransactionDetails ? (
                    <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        <Trans id="sgT9iy" />
                      </p>
                      {value9.recurringTransactionDetails.lineItems?.map(
                        (value12, value13) => (
                          <div className="flex justify-between" key={value13}>
                            <span>
                              {value12.productName}
                              {value12.quantity > 1
                                ? ` x ${value12.quantity}`
                                : null}
                            </span>
                            <span>
                              {formatPaddleAmount(
                                value12.totals.subtotal,
                                value12.totals.currencyCode,
                              )}
                            </span>
                          </div>
                        ),
                      )}
                      {value9.recurringTransactionDetails.totals ? (
                        <ReactJsxRuntime.Fragment>
                          <div className="flex justify-between border-t border-slate-200 dark:border-white/10 pt-1 mt-1">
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
                          </div>
                          <div className="flex justify-between font-medium">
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
                          </div>
                        </ReactJsxRuntime.Fragment>
                      ) : null}
                    </div>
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
                        <p className="font-medium">
                          {"credit" === value9.updateSummary.result.action ? (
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
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  <div className="flex items-center justify-end gap-2 mt-2">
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
                  </div>
                  {C10 ? (
                    <div className="text-sm text-red-500">{C10}</div>
                  ) : null}
                </div>
              ) : null}
            </Column3>
          )}
        </div>
      ) : null}
      {value11 ? (
        <div className="text-sm text-red-500 text-center">{value11}</div>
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
        <div className="mt-3 space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <Trans id="whph3w" />
          </p>
          <CloudSyncBillingPortalLink
            href={U10 || "#"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>
              <Trans id="psul7F" />
            </span>
            <ExternalLinkIcon className="h-4 w-4" />
          </CloudSyncBillingPortalLink>
        </div>
      </AppDialog>
    </CloudSyncPaddleSubscriptionItem>
  );
}
