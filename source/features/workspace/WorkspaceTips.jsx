import { TipSlot } from "./TipSlot.ts";
import { ReviewWidget } from "../marketing/ReviewWidget.jsx";
import { MobileAppTip } from "../account/MobileAppTip.jsx";
import { ReferralPrompt } from "../account/ReferralPrompt.jsx";

/** The small prompts that may show in a corner, one at a time: review, mobile app and referral. */
export function WorkspaceTips({ cloudUserID, hasSentFirstMessage }) {
  return (
    <TipSlot>
      {({ requestShowTip }) => (
        <>
          <ReviewWidget requestShowTip={requestShowTip} />
          <MobileAppTip requestShowTip={requestShowTip} />
          <ReferralPrompt
            cloudUserID={cloudUserID}
            hasSentFirstMessage={hasSentFirstMessage}
            isStreaming={false}
            isInCheckout={false}
            requestShowTip={requestShowTip}
          />
        </>
      )}
    </TipSlot>
  );
}
