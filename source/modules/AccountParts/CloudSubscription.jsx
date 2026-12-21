import { renderCloudSyncPaddleSubscriptionItem } from "./CloudSubscriptionViews/CloudSyncPaddleSubscriptionItem.jsx";
import { LinguiReact, T, ApplicationConstantsApi, handleI18nInterval, ChatUtilitiesApi, JsCookie, ApiErrorTranslationsApi, ew, ek, S, R, ThemedButtonApi, LoadingSpinnerApi, L, A, DialogApi, LinguiCore, ReactIconsSevenGlyphPackApi } from "../Account.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function CloudSubscription({
  subscription
}) {
  let {
      i18n
    } = (0, LinguiReact.z)(),
    i = T(i18n),
    [r, n] = (0, React.useState)(false),
    [d, o] = (0, React.useState)(""),
    [c, u] = (0, React.useState)(false),
    [x, m] = (0, React.useState)("select"),
    [h, f] = (0, React.useState)(null),
    [p, b] = (0, React.useState)(false),
    [g, j] = (0, React.useState)(""),
    [v, y] = (0, React.useState)(null),
    [w, N] = (0, React.useState)(false),
    [C, O] = (0, React.useState)(""),
    [_, I] = (0, React.useState)(1),
    divRef = (0, React.useRef)(null),
    [B, H] = (0, React.useState)(0),
    [U, z] = (0, React.useState)(null),
    W = subscription?.items || [],
    G = W[0] || null,
    q = G?.price?.id,
    F = G?.quantity || 1,
    K = subscription?.status,
    Z = subscription?.scheduledChange?.action === "cancel",
    V = "active" === K && !Z,
    Q = "canceled" === K || Z,
    $ = ApplicationConstantsApi.F.filter(e => e.priceId),
    J = h === q && _ === F,
    Y = subscription?.billingCycle,
    X = Y ? handleI18nInterval({
      i18n,
      interval: Y.interval,
      count: Y.frequency
    }) : "",
    ee = W.reduce((e, t) => e + Number(t?.price?.unitPrice?.amount || 0) * (t?.quantity || 1), 0),
    es = subscription?.currencyCode || G?.price?.unitPrice?.currencyCode || "USD",
    ea = async () => {
      n(true), o("");
      try {
        let t = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/subscriptions/paddle-manage", {
          body: JSON.stringify({
            subscriptionId: subscription.id
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          },
          method: "POST"
        });
        if (t.status >= 400) {
          let e = await t.json();
          o((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: e.userMessage
          }) || i18n._(ew)), n(false);
          return;
        }
        if (!t.ok) {
          o(i18n._(ew)), n(false);
          return;
        }
        let s = await t.json();
        if (!s?.url) {
          o(i18n._(ew)), n(false);
          return;
        }
        z(s.url);
      } catch (error) {
        o(i18n._(ew)), console.error(error);
      }
      n(false);
    },
    el = async ({
      priceId,
      quantity
    }) => {
      b(true), j(""), y(null);
      try {
        let a = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/subscriptions/paddle-preview", {
          body: JSON.stringify({
            subscriptionId: subscription.id,
            priceId,
            quantity
          }),
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
          },
          method: "POST"
        });
        if (a.status >= 400) {
          let e = await a.json();
          j((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: e.userMessage
          }) || i18n._(ew)), b(false);
          return;
        }
        if (!a.ok) {
          j(i18n._(ew)), b(false);
          return;
        }
        let i = await a.json();
        y(i);
      } catch (error) {
        j(i18n._(ew)), console.error(error);
      }
      b(false);
    },
    ei = e => {
      I(e), y(null), j("");
    },
    en = async () => {
      if (h && window.confirm(i18n._({
        id: "3VodGg"
      }))) {
        N(true), O("");
        try {
          let t = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/subscriptions/paddle-change-plan", {
            body: JSON.stringify({
              subscriptionId: subscription.id,
              priceId: h,
              quantity: _
            }),
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
            },
            method: "POST"
          });
          if (t.status >= 400) {
            let e = await t.json();
            O((0, ApiErrorTranslationsApi.f)({
              i18n,
              message: e.userMessage
            }) || i18n._(ew)), N(false);
            return;
          }
          if (!t.ok) {
            O(i18n._(ew)), N(false);
            return;
          }
          u(false), f(null), y(null), window.location.reload();
        } catch (error) {
          O(i18n._(ew)), console.error(error);
        }
        N(false);
      }
    },
    ed = v?.updateSummary?.result ? ek(v.updateSummary.result.amount, v.updateSummary.result.currencyCode) : "",
    eo = v?.recurringTransactionDetails?.totals,
    ec = eo ? ek(eo.total, eo.currencyCode) : "",
    eu = v?.billingCycle ? function ({
      i18n: e,
      interval,
      count = 1
    }) {
      let a = S[interval];
      return a ? e._(a, {
        count
      }) : 1 === count ? `every ${interval}` : `every ${count} ${interval}s`;
    }({
      i18n,
      interval: v.billingCycle.interval,
      count: v.billingCycle.frequency
    }) : "",
    ex = v?.nextBilledAt ? new Date(v.nextBilledAt).toLocaleDateString(i) : "",
    em = <LinguiReact.O id={"UdJnCk"} values={{
      resultCharge: ed
    }} components={{
      0: <strong />
    }} />;
  return eo && v?.billingCycle && ex ? em = <LinguiReact.O id={"ObsaEi"} values={{
    resultCharge: ed,
    recurringCharge: ec,
    recurringInterval: eu,
    nextBilledDate: ex
  }} components={{
    0: <strong />,
    1: <strong />,
    2: <strong />
  }} /> : eo && v?.billingCycle && (em = <LinguiReact.O id={"--pJcP"} values={{
    resultCharge: ed,
    recurringCharge: ec,
    recurringInterval: eu
  }} components={{
    0: <strong />,
    1: <strong />
  }} />), renderCloudSyncPaddleSubscriptionItem({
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
    z
  });
}
