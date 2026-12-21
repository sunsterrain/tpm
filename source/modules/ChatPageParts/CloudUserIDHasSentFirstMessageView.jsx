import * as React from "react";
import { useReferralModalState, ToolboxSection3, UsageLimitUtilitiesApi, AccountSection1 } from "../ChatPage.jsx";
import { ReferralDialog } from "./ReferralDialog.jsx";
export function CloudUserIDHasSentFirstMessageView({
  cloudUserID,
  hasSentFirstMessage,
  isStreaming,
  isInCheckout,
  requestShowTip
}) {
  let [referral, setReferral] = (0, React.useState)(null),
    [show, setShow] = (0, React.useState)(false),
    [referralModalState, setReferralModalState] = useReferralModalState({}),
    [u, m] = (0, React.useState)(false),
    x = (0, React.useRef)(null),
    p = (0, React.useRef)(null);
  return ((0, React.useEffect)(() => {
    if (!cloudUserID) {
      setReferral(null), m(false), x.current = null;
      return;
    }
    if (x.current === cloudUserID || (0, ToolboxSection3.V)()) return;
    x.current = cloudUserID;
    let t = false;
    return (async () => {
      try {
        let e = await fetch("/api/cloud/me");
        if (!e.ok) return;
        let s = await e.json();
        t || setReferral(s.referral || null);
      } catch (error) {
        console.error("failed to fetch cloud/me", error);
      }
    })(), () => {
      t = true;
    };
  }, [cloudUserID]), (0, React.useEffect)(() => {
    if (!show && !u && function ({
      referral: e,
      modalState,
      hasSentFirstMessage: s,
      isCloudAuthed,
      isStreaming: n,
      isInCheckout: i,
      now = Date.now()
    }) {
      if (!e || !isCloudAuthed || !s || n || i || e.friendsPurchased >= UsageLimitUtilitiesApi.V) return false;
      let l = modalState || {};
      return !l.dismissedForever && (!l.snoozeUntil || !(l.snoozeUntil > now)) && (!l.lastShownAt || !(now - l.lastShownAt < UsageLimitUtilitiesApi.k));
    }({
      referral,
      modalState: referralModalState,
      hasSentFirstMessage,
      isCloudAuthed: !!cloudUserID,
      isStreaming,
      isInCheckout
    })) return p.current = setTimeout(() => {
      (!requestShowTip || requestShowTip("TIP_REFERRAL_PROGRAM")) && ((0, AccountSection1.f)("referral-modal-shown"), setReferralModalState(e => ({
        ...(e || {}),
        lastShownAt: Date.now()
      })), setShow(true));
    }, 15e3), () => {
      p.current && (clearTimeout(p.current), p.current = null);
    };
  }, [referral, referralModalState, cloudUserID, hasSentFirstMessage, isStreaming, isInCheckout, show, u, requestShowTip, setReferralModalState]), referral) ? <ReferralDialog show={show} referral={referral} onSnooze={() => {
    (0, AccountSection1.f)("referral-modal-dismissed", {
      kind: "snooze"
    }), setReferralModalState(e => ({
      ...(e || {}),
      snoozeUntil: Date.now() + 12096e5
    })), m(true), setShow(false);
  }} onDismissForever={() => {
    (0, AccountSection1.f)("referral-modal-dismissed", {
      kind: "forever"
    }), setReferralModalState(e => ({
      ...(e || {}),
      dismissedForever: true
    })), m(true), setShow(false);
  }} /> : null;
}
