import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import {
  resolveI18nLocale,
  getCloudStoragePlanName,
  e_,
  handleI18nInterval,
  getSubscriptionItemAmount,
  getSubscriptionItemCurrency,
  eC,
  translateSubscriptionStatus,
  formatStripeAmount,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
export function CloudSyncStripeSubscriptionItemView({ subscription }) {
  let { i18n } = useLingui(),
    l = resolveI18nLocale(i18n),
    [i, r] = React.useState(false),
    [n, d] = React.useState(""),
    o = subscription?.data?.items?.data || [],
    c = o.length > 1,
    u = o[0] || null,
    x = subscription?.data?.status,
    m = !!subscription?.data?.cancel_at_period_end,
    h = "cancelled" === x || "canceled" === x || ("active" === x && m),
    f = "active" === x && !m,
    p = getCloudStoragePlanName(e_(u) || subscription?.data?.plan?.product),
    b = u?.quantity || subscription?.data?.quantity || 1,
    g = handleI18nInterval({
      i18n,
      interval:
        u?.price?.recurring?.interval ||
        u?.plan?.interval ||
        subscription?.data?.plan?.interval,
      count:
        u?.price?.recurring?.interval_count || u?.plan?.interval_count || 1,
    }),
    j = o.reduce(
      (e, t) => e + getSubscriptionItemAmount(t) * (t?.quantity || 1),
      0,
    ),
    v = getSubscriptionItemCurrency(u) || subscription?.data?.currency || "usd",
    y =
      Number(
        subscription?.data?.current_period_end ?? u?.current_period_end ?? 0,
      ) || null,
    w = async () => {
      r(true);
      d("");
      try {
        let e = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/manage",
          {
            body: JSON.stringify({
              redirect: window.location.href,
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (e.status >= 400) {
          let t = await e.json();
          d(
            handleI18nMessage({
              i18n,
              message: t.userMessage,
            }) || i18n._(eC),
          );
          r(false);
          return;
        }
        if (!e.ok) {
          d(i18n._(eC));
          r(false);
          return;
        }
        let t = await e.json();
        if (!t || !t.url) {
          d(i18n._(eC));
          r(false);
          return;
        }
        window.location.href = t.url;
      } catch (error) {
        d(i18n._(eC));
        console.error(error);
      }
      r(false);
    };
  return (
    <div
      data-element-id="cloud-sync-stripe-subscription-item"
      data-element-key={subscription.id}
      className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-4 flex flex-col gap-1"
    >
      <div className="flex flex-row items-start justify-between gap-3">
        <div className="text-sm font-medium inline-flex items-center flex-wrap gap-2">
          <span>{c ? <Trans id="Ie5XDH" /> : p}</span>
          {!c && b > 1 ? ` x ${b}` : null}
          {h ? (
            <div className="text-xs text-white px-2 py-1 bg-red-500 rounded-md inline-block">
              <Trans id="vv7kpg" />
            </div>
          ) : f ? (
            <div className="text-xs text-white px-2 py-1 bg-green-500 rounded-md inline-block">
              <Trans id="F6pfE9" />
            </div>
          ) : (
            <div className="text-xs text-white px-2 py-1 bg-gray-500 rounded-md inline-block">
              {translateSubscriptionStatus({
                i18n,
                status: x,
              })}
            </div>
          )}
        </div>
        <button
          data-element-id="cloud-sync-stripe-subscription-manage-billing-button"
          type="button"
          onClick={w}
          disabled={i}
          className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline focus-visible:underline disabled:text-slate-400 dark:disabled:text-slate-500 disabled:no-underline transition-colors"
        >
          {i ? <LoadingSpinner /> : null}
          <span>
            <Trans id="2Eoi_a" />
          </span>
        </button>
      </div>
      {!c && u ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="a7u1N9" />
          {":"}{" "}
          {formatStripeAmount(
            getSubscriptionItemAmount(u),
            getSubscriptionItemCurrency(u) || v,
          )}
          {b > 1 ? ` x ${b}` : null}
          {g}
        </div>
      ) : null}
      {c ? (
        <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-col gap-1">
          <p className="font-medium text-slate-800 dark:text-slate-100">
            <Trans id="GuBBqJ" />
          </p>
          {o.map((e, s) => (
            <div
              className="flex items-start justify-between gap-2 ps-2"
              key={e.id || s}
            >
              <span className="min-w-0 break-words">
                {getCloudStoragePlanName(e_(e))}
                {e.quantity > 1 ? ` x ${e.quantity}` : null}
              </span>
              <span className="shrink-0 tabular-nums">
                {formatStripeAmount(
                  getSubscriptionItemAmount(e) * (e.quantity || 1),
                  getSubscriptionItemCurrency(e) || v,
                )}
              </span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 dark:border-white/10 font-medium text-slate-800 dark:text-slate-100">
            <span>
              <Trans id="72c5Qo" />
            </span>
            <span className="tabular-nums">
              {formatStripeAmount(j, v)}
              {g}
            </span>
          </div>
        </div>
      ) : null}
      {h && y ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="FP9FYD" />
          {":"} {new Date(1e3 * y).toLocaleString(l)}
        </div>
      ) : null}
      {!h && y ? (
        <div className="text-xs text-slate-600 dark:text-slate-300">
          <Trans id="nusEoP" />
          {":"} {new Date(1e3 * y).toLocaleString(l)}
        </div>
      ) : null}
      {n ? <div className="text-sm text-red-500 text-center">{n}</div> : null}
    </div>
  );
}
