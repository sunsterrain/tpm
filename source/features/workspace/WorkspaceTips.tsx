import { TipSlot } from "./TipSlot.ts";
import { ReviewWidget } from "../marketing/ReviewWidget.tsx";
import { MobileAppTip } from "../account/MobileAppTip.tsx";
import { ReferralPrompt } from "../account/ReferralPrompt.tsx";

/** The small prompts that may show in a corner, one at a time: review, mobile app and referral. */
export function WorkspaceTips({
  cloudUserID,
  hasSentFirstMessage,
}: {
  cloudUserID: string;
  hasSentFirstMessage: boolean;
}) {
  return (
    <TipSlot>
      {({ requestShowTip }: { requestShowTip: (tipID: string) => boolean }) => (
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
