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
    [flag, setFlag] = React.useState(false),
    ref = React.useRef(null),
    ref2 = React.useRef(null);
  return (React.useEffect(() => {
    if (!cloudUserID) {
      setReferral(null);
      setFlag(false);
      ref.current = null;
      return;
    }
    if (ref.current === cloudUserID || isAnonymousCloudUser()) return;
    ref.current = cloudUserID;
    let flag2 = false;
    (async () => {
      try {
        let response = await fetch("/api/cloud/me");
        if (!response.ok) return;
        let data = await response.json();
        flag2 || setReferral(data.referral || null);
      } catch (error) {
        console.error("failed to fetch cloud/me", error);
      }
    })();
    return () => {
      flag2 = true;
    };
  }, [cloudUserID]),
  React.useEffect(() => {
    if (
      !show &&
      !flag &&
      (function ({
        referral: referral2,
        modalState,
        hasSentFirstMessage: hasSentFirstMessage2,
        isCloudAuthed,
        isStreaming: isStreaming2,
        isInCheckout: isInCheckout2,
        now = Date.now(),
      }) {
        if (
          !referral2 ||
          !isCloudAuthed ||
          !hasSentFirstMessage2 ||
          isStreaming2 ||
          isInCheckout2 ||
          referral2.friendsPurchased >= REFERRAL_FRIENDS_PURCHASED_THRESHOLD
        )
          return false;
        let value = modalState || {};
        return (
          !value.dismissedForever &&
          (!value.snoozeUntil || !(value.snoozeUntil > now)) &&
          (!value.lastShownAt || !(now - value.lastShownAt < TWO_WEEKS_MS))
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
      ref2.current = setTimeout(() => {
        if (!requestShowTip || requestShowTip("TIP_REFERRAL_PROGRAM")) {
          trackVercelEvent("referral-modal-shown");
          setReferralModalState((previousReferralModalState) => ({
            ...(previousReferralModalState || {}),
            lastShownAt: Date.now(),
          }));
          setShow(true);
        }
      }, 15e3);
      return () => {
        if (ref2.current) {
          clearTimeout(ref2.current);
          ref2.current = null;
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
    flag,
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
        setReferralModalState((previousReferralModalState) => ({
          ...(previousReferralModalState || {}),
          snoozeUntil: Date.now() + 12096e5,
        }));
        setFlag(true);
        setShow(false);
      }}
      onDismissForever={() => {
        trackVercelEvent("referral-modal-dismissed", {
          kind: "forever",
        });
        setReferralModalState((previousReferralModalState) => ({
          ...(previousReferralModalState || {}),
          dismissedForever: true,
        }));
        setFlag(true);
        setShow(false);
      }}
    />
  ) : null;
}
