import * as React from "react";
import { useReferralModalState } from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import {
  REFERRAL_FRIENDS_PURCHASED_THRESHOLD,
  TWO_WEEKS_MS,
} from "../providers/UsageLimitUtilities.jsx";
import { isAnonymousCloudUser } from "../Toolbox.jsx";
import { ReferralDialog } from "./ReferralDialog.jsx";
export function CloudUserIDHasSentFirstMessageView({
  cloudUserID,
  hasSentFirstMessage,
  isStreaming,
  isInCheckout,
  requestShowTip,
}) {
  let [referral, setReferral] = React.useState(null),
    [show, setShow] = React.useState(false),
    [referralModalState, setReferralModalState] = useReferralModalState({}),
    [u, m] = React.useState(false),
    x = React.useRef(null),
    p = React.useRef(null);
  return (React.useEffect(() => {
    if (!cloudUserID) {
      setReferral(null);
      m(false);
      x.current = null;
      return;
    }
    if (x.current === cloudUserID || isAnonymousCloudUser()) return;
    x.current = cloudUserID;
    let t = false;
    (async () => {
      try {
        let e = await fetch("/api/cloud/me");
        if (!e.ok) return;
        let s = await e.json();
        t || setReferral(s.referral || null);
      } catch (error) {
        console.error("failed to fetch cloud/me", error);
      }
    })();
    return () => {
      t = true;
    };
  }, [cloudUserID]),
  React.useEffect(() => {
    if (
      !show &&
      !u &&
      (function ({
        referral: e,
        modalState,
        hasSentFirstMessage: s,
        isCloudAuthed,
        isStreaming: n,
        isInCheckout: i,
        now = Date.now(),
      }) {
        if (
          !e ||
          !isCloudAuthed ||
          !s ||
          n ||
          i ||
          e.friendsPurchased >= REFERRAL_FRIENDS_PURCHASED_THRESHOLD
        )
          return false;
        let l = modalState || {};
        return (
          !l.dismissedForever &&
          (!l.snoozeUntil || !(l.snoozeUntil > now)) &&
          (!l.lastShownAt || !(now - l.lastShownAt < TWO_WEEKS_MS))
        );
      })({
        referral,
        modalState: referralModalState,
        hasSentFirstMessage,
        isCloudAuthed: !!cloudUserID,
        isStreaming,
        isInCheckout,
      })
    ) {
      p.current = setTimeout(() => {
        if (!requestShowTip || requestShowTip("TIP_REFERRAL_PROGRAM")) {
          trackVercelEvent("referral-modal-shown");
          setReferralModalState((e) => ({
            ...(e || {}),
            lastShownAt: Date.now(),
          }));
          setShow(true);
        }
      }, 15e3);
      return () => {
        if (p.current) {
          clearTimeout(p.current);
          p.current = null;
        }
      };
    }
  }, [
    referral,
    referralModalState,
    cloudUserID,
    hasSentFirstMessage,
    isStreaming,
    isInCheckout,
    show,
    u,
    requestShowTip,
    setReferralModalState,
  ]),
  referral) ? (
    <ReferralDialog
      show={show}
      referral={referral}
      onSnooze={() => {
        trackVercelEvent("referral-modal-dismissed", {
          kind: "snooze",
        });
        setReferralModalState((e) => ({
          ...(e || {}),
          snoozeUntil: Date.now() + 12096e5,
        }));
        m(true);
        setShow(false);
      }}
      onDismissForever={() => {
        trackVercelEvent("referral-modal-dismissed", {
          kind: "forever",
        });
        setReferralModalState((e) => ({
          ...(e || {}),
          dismissedForever: true,
        }));
        m(true);
        setShow(false);
      }}
    />
  ) : null;
}
