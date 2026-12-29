import { useEffect, useRef, useState } from "react";
import { useReferralModalState } from "./accountPreferences.ts";
import { trackVercelEvent } from "./accountHelpers.ts";
import { REFERRAL_FRIENDS_PURCHASED_THRESHOLD, TWO_WEEKS_MS } from "./UsageLimitUtilities.ts";
import { isAnonymousCloudUser } from "../plugins/toolboxHelpers.ts";
import { ReferralDialog } from "./ReferralDialog.tsx";

interface ShouldShowReferralModalInput {
  referral: any;
  modalState: Record<string, any>;
  hasSentFirstMessage: boolean;
  isCloudAuthed: boolean;
  isStreaming: boolean;
  isInCheckout: boolean;
  now?: number;
}

function shouldShowReferralModal({
  referral,
  modalState,
  hasSentFirstMessage,
  isCloudAuthed,
  isStreaming,
  isInCheckout,
  now = Date.now(),
}: ShouldShowReferralModalInput) {
  if (
    !referral ||
    !isCloudAuthed ||
    !hasSentFirstMessage ||
    isStreaming ||
    isInCheckout ||
    referral.friendsPurchased >= REFERRAL_FRIENDS_PURCHASED_THRESHOLD
  )
    return false;
  const savedState = modalState || {};
  return (
    !savedState.dismissedForever &&
    (!savedState.snoozeUntil || !(savedState.snoozeUntil > now)) &&
    (!savedState.lastShownAt || !(now - savedState.lastShownAt < TWO_WEEKS_MS))
  );
}

interface ReferralPromptProps {
  cloudUserID: string;
  hasSentFirstMessage: boolean;
  isStreaming: boolean;
  isInCheckout: boolean;
  requestShowTip: (tipID: string) => boolean;
}

export function ReferralPrompt({
  cloudUserID,
  hasSentFirstMessage,
  isStreaming,
  isInCheckout,
  requestShowTip,
}: ReferralPromptProps) {
  const [referral, setReferral] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [referralModalState, setReferralModalState] = useReferralModalState({});
  const [isReferralDismissed, setIsReferralDismissed] = useState(false);
  const checkedCloudUserIDRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);
  useEffect(() => {
    if (!cloudUserID) {
      setReferral(null);
      setIsReferralDismissed(false);
      checkedCloudUserIDRef.current = null;
      return;
    }
    if (checkedCloudUserIDRef.current === cloudUserID || isAnonymousCloudUser()) return;
    checkedCloudUserIDRef.current = cloudUserID;
    let isCancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/cloud/me");
        if (!response.ok) return;
        const json = await response.json();
        if (!isCancelled) {
          setReferral(json.referral || null);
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
      shouldShowReferralModal({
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
      }, 15_000);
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
            snoozeUntil: Date.now() + 1_209_600_000,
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
