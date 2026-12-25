import { useEffect, useRef, useState } from "react";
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
  const [referral, setReferral] = useState(null);
  const [show, setShow] = useState(false);
  const [referralModalState, setReferralModalState] = useReferralModalState({});
  const [isReferralDismissed, setIsReferralDismissed] = useState(false);
  const ref = useRef(null);
  const timerRef = useRef(null);
  useEffect(() => {
    if (!cloudUserID) {
      setReferral(null);
      setIsReferralDismissed(false);
      ref.current = null;
      return;
    }
    if (ref.current === cloudUserID || isAnonymousCloudUser()) return;
    ref.current = cloudUserID;
    let isCancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/cloud/me");
        if (!response.ok) return;
        const data = await response.json();
        if (!isCancelled) {
          setReferral(data.referral || null);
        }
      } catch (error) {
        console.error("failed to fetch cloud/me", error);
      }
    })();
    return () => {
      isCancelled = true;
    };
  }, [cloudUserID]);
  useEffect(() => {
    if (
      !show &&
      !isReferralDismissed &&
      (function ({
        referral,
        modalState,
        hasSentFirstMessage,
        isCloudAuthed,
        isStreaming,
        isInCheckout,
        now = Date.now(),
      }) {
        if (
          !referral ||
          !isCloudAuthed ||
          !hasSentFirstMessage ||
          isStreaming ||
          isInCheckout ||
          referral.friendsPurchased >= REFERRAL_FRIENDS_PURCHASED_THRESHOLD
        )
          return false;
        const modalState2 = modalState || {};
        return (
          !modalState2.dismissedForever &&
          (!modalState2.snoozeUntil || !(modalState2.snoozeUntil > now)) &&
          (!modalState2.lastShownAt ||
            !(now - modalState2.lastShownAt < TWO_WEEKS_MS))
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
      timerRef.current = setTimeout(() => {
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
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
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
    isReferralDismissed,
    requestShowTip,
    setReferralModalState,
  ]);
  if (referral) {
    return (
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
          setIsReferralDismissed(true);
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
          setIsReferralDismissed(true);
          setShow(false);
        }}
      />
    );
  }
  return null;
}
