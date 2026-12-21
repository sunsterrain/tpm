import { renderCloudSyncPaddleSubscriptionItem } from "./CloudSubscriptionViews/CloudSyncPaddleSubscriptionItem.jsx";
import {
  resolveI18nLocale,
  handleI18nInterval,
  ew,
  formatPaddleAmount,
  billingIntervalLabels,
} from "../Account.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { CLOUD_STORAGE_ADDON_OPTIONS } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import * as React from "react";
import "react/jsx-runtime";
export function CloudSubscription({ subscription }) {
  let { i18n } = useLingui(),
    i = resolveI18nLocale(i18n),
    [r, n] = React.useState(false),
    [d, o] = React.useState(""),
    [c, u] = React.useState(false),
    [x, m] = React.useState("select"),
    [h, f] = React.useState(null),
    [p, b] = React.useState(false),
    [g, j] = React.useState(""),
    [v, y] = React.useState(null),
    [w, N] = React.useState(false),
    [C, O] = React.useState(""),
    [_, I] = React.useState(1),
    divRef = React.useRef(null),
    [B, H] = React.useState(0),
    [U, z] = React.useState(null),
    W = subscription?.items || [],
    G = W[0] || null,
    q = G?.price?.id,
    F = G?.quantity || 1,
    K = subscription?.status,
    Z = subscription?.scheduledChange?.action === "cancel",
    V = "active" === K && !Z,
    Q = "canceled" === K || Z,
    $ = CLOUD_STORAGE_ADDON_OPTIONS.filter((e) => e.priceId),
    J = h === q && _ === F,
    Y = subscription?.billingCycle,
    X = Y
      ? handleI18nInterval({
          i18n,
          interval: Y.interval,
          count: Y.frequency,
        })
      : "",
    ee = W.reduce(
      (e, t) =>
        e + Number(t?.price?.unitPrice?.amount || 0) * (t?.quantity || 1),
      0,
    ),
    es =
      subscription?.currencyCode || G?.price?.unitPrice?.currencyCode || "USD",
    ea = async () => {
      n(true);
      o("");
      try {
        let t = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-manage",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (t.status >= 400) {
          let e = await t.json();
          o(
            handleI18nMessage({
              i18n,
              message: e.userMessage,
            }) || i18n._(ew),
          );
          n(false);
          return;
        }
        if (!t.ok) {
          o(i18n._(ew));
          n(false);
          return;
        }
        let s = await t.json();
        if (!s?.url) {
          o(i18n._(ew));
          n(false);
          return;
        }
        z(s.url);
      } catch (error) {
        o(i18n._(ew));
        console.error(error);
      }
      n(false);
    },
    el = async ({ priceId, quantity }) => {
      b(true);
      j("");
      y(null);
      try {
        let a = await fetch(
          resolveApiOrigin() + "/api/cloud/subscriptions/paddle-preview",
          {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId,
              quantity,
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
            method: "POST",
          },
        );
        if (a.status >= 400) {
          let e = await a.json();
          j(
            handleI18nMessage({
              i18n,
              message: e.userMessage,
            }) || i18n._(ew),
          );
          b(false);
          return;
        }
        if (!a.ok) {
          j(i18n._(ew));
          b(false);
          return;
        }
        let i = await a.json();
        y(i);
      } catch (error) {
        j(i18n._(ew));
        console.error(error);
      }
      b(false);
    },
    ei = (e) => {
      I(e);
      y(null);
      j("");
    },
    en = async () => {
      if (
        h &&
        window.confirm(
          i18n._({
            id: "3VodGg",
          }),
        )
      ) {
        N(true);
        O("");
        try {
          let t = await fetch(
            resolveApiOrigin() + "/api/cloud/subscriptions/paddle-change-plan",
            {
              body: JSON.stringify({
                subscriptionId: subscription.id,
                priceId: h,
                quantity: _,
              }),
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              method: "POST",
            },
          );
          if (t.status >= 400) {
            let e = await t.json();
            O(
              handleI18nMessage({
                i18n,
                message: e.userMessage,
              }) || i18n._(ew),
            );
            N(false);
            return;
          }
          if (!t.ok) {
            O(i18n._(ew));
            N(false);
            return;
          }
          u(false);
          f(null);
          y(null);
          window.location.reload();
        } catch (error) {
          O(i18n._(ew));
          console.error(error);
        }
        N(false);
      }
    },
    ed = v?.updateSummary?.result
      ? formatPaddleAmount(
          v.updateSummary.result.amount,
          v.updateSummary.result.currencyCode,
        )
      : "",
    eo = v?.recurringTransactionDetails?.totals,
    ec = eo ? formatPaddleAmount(eo.total, eo.currencyCode) : "",
    eu = v?.billingCycle
      ? (function ({ i18n: e, interval, count = 1 }) {
          let a = billingIntervalLabels[interval];
          return a
            ? e._(a, {
                count,
              })
            : 1 === count
              ? `every ${interval}`
              : `every ${count} ${interval}s`;
        })({
          i18n,
          interval: v.billingCycle.interval,
          count: v.billingCycle.frequency,
        })
      : "",
    ex = v?.nextBilledAt ? new Date(v.nextBilledAt).toLocaleDateString(i) : "",
    em = (
      <Trans
        id="UdJnCk"
        values={{
          resultCharge: ed,
        }}
        components={{
          0: <strong />,
        }}
      />
    );
  eo && v?.billingCycle && ex
    ? (em = (
        <Trans
          id="ObsaEi"
          values={{
            resultCharge: ed,
            recurringCharge: ec,
            recurringInterval: eu,
            nextBilledDate: ex,
          }}
          components={{
            0: <strong />,
            1: <strong />,
            2: <strong />,
          }}
        />
      ))
    : eo &&
      v?.billingCycle &&
      (em = (
        <Trans
          id="--pJcP"
          values={{
            resultCharge: ed,
            recurringCharge: ec,
            recurringInterval: eu,
          }}
          components={{
            0: <strong />,
            1: <strong />,
          }}
        />
      ));
  return renderCloudSyncPaddleSubscriptionItem({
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
  });
}
