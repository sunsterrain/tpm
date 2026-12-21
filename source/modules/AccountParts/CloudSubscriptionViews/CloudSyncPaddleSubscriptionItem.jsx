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
export function renderCloudSyncPaddleSubscriptionItem({
  subscription,
  Q,
  V,
  i18n,
  K,
  u,
  m,
  f,
  I,
  y,
  j,
  ea,
  r,
  W,
  es,
  ee,
  X,
  i,
  c,
  x,
  divRef,
  $,
  h,
  O,
  q,
  F,
  _,
  ei,
  J,
  H,
  el,
  p,
  B,
  g,
  v,
  em,
  en,
  w,
  C,
  d,
  U,
  z,
}) {
  return (
    <div
      data-element-id="cloud-sync-paddle-subscription-item"
      data-element-key={subscription.id}
      className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex flex-col gap-4"
    >
      <div className="flex flex-row items-start justify-between gap-3 flex-wrap">
        <div className="text-sm font-semibold inline-flex items-center flex-wrap gap-2.5">
          {Q ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-red-500 rounded inline-block">
              <Trans id="vv7kpg" />
            </div>
          ) : V ? (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-green-500 rounded inline-block">
              <Trans id="F6pfE9" />
            </div>
          ) : (
            <div className="text-[11px] font-semibold uppercase tracking-wide text-white px-2 py-0.5 bg-gray-500 rounded inline-block">
              {translateSubscriptionStatus({
                i18n,
                status: K,
              })}
            </div>
          )}
          <span>
            <Trans id="Ie5XDH" />
          </span>
        </div>
        <div className="shrink-0 inline-flex items-center gap-2 flex-wrap">
          {V ? (
            <ThemedButton
              data-element-id="cloud-sync-subscription-update-plan-button"
              theme="slate"
              onClick={() => {
                u((e) => !e);
                m("select");
                f(null);
                I(1);
                y(null);
                j("");
              }}
              className="whitespace-nowrap"
            >
              <Trans id="tIoZo5" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="cloud-sync-subscription-manage-billing-button"
            onClick={ea}
            disabled={r}
            className="whitespace-nowrap"
          >
            {r ? <LoadingSpinner /> : null}
            <span>
              <Trans id="53hao2" />
            </span>
          </ThemedButton>
        </div>
      </div>
      {W.length > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Trans id="lWy5a1" />
          </p>
          <div className="flex flex-col gap-1.5 text-sm text-slate-700 dark:text-slate-200">
            {W.map((e, a) => (
              <div
                className="flex items-start justify-between gap-3"
                key={e.product?.id || a}
              >
                <span className="min-w-0 break-words">
                  {e.product?.name || <Trans id="HX5SVx" />}
                  {e.quantity > 1 ? (
                    <span className="text-slate-500 dark:text-slate-400">
                      {" "}
                      {"× "}
                      {e.quantity}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 tabular-nums">
                  {formatPaddleAmount(
                    Number(e.price?.unitPrice?.amount || 0) * (e.quantity || 1),
                    e.price?.unitPrice?.currencyCode || es,
                  )}
                </span>
              </div>
            ))}
            <div className="mt-1 pt-2 flex items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-900 dark:text-white">
              <span>
                <Trans id="72c5Qo" />
              </span>
              <span className="tabular-nums">
                {formatPaddleAmount(ee, es)}
                <span className="text-slate-500 dark:text-slate-400 font-normal">
                  {X}
                </span>
              </span>
            </div>
          </div>
        </div>
      ) : null}
      {Q && subscription?.currentBillingPeriod?.endsAt ? (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="FP9FYD" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.currentBillingPeriod.endsAt).toLocaleString(
              i,
            )}
          </span>
        </div>
      ) : null}
      {!Q && subscription?.nextBilledAt ? (
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="nusEoP" />
          {":"}{" "}
          <span className="text-slate-700 dark:text-slate-200">
            {new Date(subscription.nextBilledAt).toLocaleString(i)}
          </span>
        </div>
      ) : null}
      {c ? (
        <div className="mt-1 flex flex-col gap-3 pt-3 border-t border-slate-200 dark:border-white/10">
          {"select" === x ? (
            <div ref={divRef} className="flex flex-col gap-3">
              <p className="text-sm font-medium">
                <Trans id="lS-PQK" />
              </p>
              <div
                data-element-id="cloud-sync-subscription-plan-list"
                className="flex flex-col gap-2"
              >
                {$.map((a) => (
                  <label
                    data-element-id="cloud-sync-subscription-plan-item"
                    data-element-key={a.priceId}
                    className={joinClassNames(
                      "flex flex-col gap-2 p-3 rounded-lg border cursor-pointer transition-colors",
                      h === a.priceId
                        ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50 dark:bg-blue-500/10"
                        : "border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5",
                    )}
                    key={a.priceId}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        data-element-id="cloud-sync-subscription-plan-input"
                        type="radio"
                        name={`change-plan-${subscription.id}`}
                        value={a.priceId}
                        checked={h === a.priceId}
                        onChange={() =>
                          (({ priceId, quantity = 1 }) => {
                            f(priceId);
                            I(quantity);
                            O("");
                            y(null);
                            j("");
                          })({
                            priceId: a.priceId,
                            quantity: a.priceId === q ? F : 1,
                          })
                        }
                        className="accent-blue-600 shrink-0"
                      />
                      <div className="flex flex-1 items-center justify-between gap-2">
                        <span className="text-sm font-medium flex items-center gap-1.5">
                          {(function ({ i18n: e, plan }) {
                            let s = planIntervalLabels[plan?.interval];
                            return s && plan?.storageGB
                              ? e._(s, {
                                  storageGB: plan.storageGB,
                                })
                              : plan?.label;
                          })({
                            i18n,
                            plan: a,
                          })}
                          {a.priceId === q ? (
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-500/20 px-1.5 py-0.5 rounded">
                              <Trans id="Hp1l6f" />
                            </span>
                          ) : null}
                        </span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          {a.allowQuantity && h === a.priceId && _ > 1
                            ? `${a.unitPrice} x ${_}`
                            : (function ({ i18n: e, plan }) {
                                let s = planIntervalPerLabels[plan?.interval];
                                return s && plan?.unitPrice
                                  ? e._(s, {
                                      price: plan.unitPrice,
                                    })
                                  : plan?.displayPrice;
                              })({
                                i18n,
                                plan: a,
                              })}
                        </span>
                      </div>
                    </div>
                    {a.allowQuantity && h === a.priceId ? (
                      <div
                        data-element-id="cloud-sync-subscription-quantity-panel"
                        className="flex items-center justify-between gap-2 ms-7 pt-1 border-t border-slate-200 dark:border-white/10"
                        onClick={(e) => e.preventDefault()}
                      >
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          <Trans id="u9tf3r" />
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <button
                              data-element-id="cloud-sync-subscription-quantity-decrease-button"
                              type="button"
                              disabled={_ <= 1}
                              onClick={() => ei(_ - 1)}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-medium border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-medium tabular-nums">
                              {_}
                            </span>
                            <button
                              data-element-id="cloud-sync-subscription-quantity-increase-button"
                              type="button"
                              disabled={_ >= 10}
                              onClick={() => ei(_ + 1)}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-medium border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            ({_ * (a.storageGB || 1)}
                            {" GB)"}
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </label>
                ))}
              </div>
              <div className="flex justify-end">
                <ThemedButton
                  data-element-id="cloud-sync-subscription-plan-next-button"
                  onClick={() => {
                    if (h && !J) {
                      divRef.current && H(divRef.current.offsetHeight);
                      m("preview");
                      el({
                        priceId: h,
                        quantity: _,
                      });
                    }
                  }}
                  disabled={!h || J}
                >
                  <Trans id="hXzOVo" />
                </ThemedButton>
              </div>
            </div>
          ) : (
            <div
              className="flex flex-col gap-3"
              style={
                p
                  ? {
                      minHeight: B,
                    }
                  : void 0
              }
            >
              <p className="text-sm font-medium">
                <Trans id="aOa8yK" />
              </p>
              {p ? (
                <div className="flex-1 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <LoadingSpinner />
                  <Trans id="WdmJIX" />
                </div>
              ) : null}
              {g ? <div className="text-sm text-red-500">{g}</div> : null}
              {v ? (
                <div className="flex flex-col gap-2 p-3 rounded-lg bg-slate-50 dark:bg-white/5 text-sm">
                  {v.immediateTransaction ? (
                    <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        <Trans id="2qsVHx" />
                      </p>
                      {v.immediateTransaction.lineItems?.map((e, a) => (
                        <div className="flex justify-between" key={a}>
                          <span>
                            {e.productName}
                            {e.quantity > 1 ? ` x ${e.quantity}` : null}
                            {e.proration ? (
                              <span className="text-slate-400 dark:text-slate-500">
                                {" "}
                                {"("}
                                {e.proration.billingPeriod ? (
                                  `${new Date(e.proration.billingPeriod.startsAt).toLocaleDateString(i)} – ${new Date(e.proration.billingPeriod.endsAt).toLocaleDateString(i)}`
                                ) : (
                                  <Trans id="ZqIqFk" />
                                )}
                                )
                              </span>
                            ) : null}
                          </span>
                          <span>
                            {formatPaddleAmount(
                              e.totals.total,
                              e.totals.currencyCode,
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {v.recurringTransactionDetails ? (
                    <div className="flex flex-col gap-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1">
                      <p className="font-medium text-slate-800 dark:text-slate-100">
                        <Trans id="sgT9iy" />
                      </p>
                      {v.recurringTransactionDetails.lineItems?.map((e, s) => (
                        <div className="flex justify-between" key={s}>
                          <span>
                            {e.productName}
                            {e.quantity > 1 ? ` x ${e.quantity}` : null}
                          </span>
                          <span>
                            {formatPaddleAmount(
                              e.totals.subtotal,
                              e.totals.currencyCode,
                            )}
                          </span>
                        </div>
                      ))}
                      {v.recurringTransactionDetails.totals ? (
                        <ReactJsxRuntime.Fragment>
                          <div className="flex justify-between border-t border-slate-200 dark:border-white/10 pt-1 mt-1">
                            <span>
                              <Trans id="JpohL9" />
                            </span>
                            <span>
                              {formatPaddleAmount(
                                v.recurringTransactionDetails.totals.tax,
                                v.recurringTransactionDetails.totals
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
                                v.recurringTransactionDetails.totals.total,
                                v.recurringTransactionDetails.totals
                                  .currencyCode,
                              )}
                            </span>
                          </div>
                        </ReactJsxRuntime.Fragment>
                      ) : null}
                    </div>
                  ) : null}
                  {v.updateSummary ? (
                    <div className="text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-white/10 pt-2 mt-1 space-y-1">
                      {v.updateSummary.credit ? (
                        <p>
                          <Trans
                            id="4V3XD5"
                            values={{
                              0: formatPaddleAmount(
                                v.updateSummary.credit.amount,
                                v.updateSummary.credit.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {v.updateSummary.charge ? (
                        <p>
                          <Trans
                            id="oo2piC"
                            values={{
                              0: formatPaddleAmount(
                                v.updateSummary.charge.amount,
                                v.updateSummary.charge.currencyCode,
                              ),
                            }}
                            components={{
                              0: <strong />,
                            }}
                          />
                        </p>
                      ) : null}
                      {v.updateSummary.result ? (
                        <p className="font-medium">
                          {"credit" === v.updateSummary.result.action ? (
                            <Trans
                              id="7pz1wv"
                              values={{
                                0: formatPaddleAmount(
                                  v.updateSummary.result.amount,
                                  v.updateSummary.result.currencyCode,
                                ),
                              }}
                              components={{
                                0: <strong />,
                              }}
                            />
                          ) : (
                            em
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
                        m("select");
                        y(null);
                        j("");
                        O("");
                      }}
                    >
                      <Trans id="iH8pgl" />
                    </ThemedButton>
                    <ThemedButton
                      data-element-id="cloud-sync-subscription-confirm-plan-button"
                      onClick={en}
                      disabled={w}
                    >
                      {w ? <LoadingSpinner /> : null}
                      <Trans id="7-Ik_w" />
                    </ThemedButton>
                  </div>
                  {C ? <div className="text-sm text-red-500">{C}</div> : null}
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
      {d ? <div className="text-sm text-red-500 text-center">{d}</div> : null}
      <AppDialog
        data-element-id="cloud-sync-billing-portal-dialog"
        open={!!U}
        setOpen={(e) => {
          e || z(null);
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
          <a
            data-element-id="cloud-sync-billing-portal-link"
            href={U || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 px-4 py-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <span>
              <Trans id="psul7F" />
            </span>
            <ExternalLinkIcon className="h-4 w-4" />
          </a>
        </div>
      </AppDialog>
    </div>
  );
}
