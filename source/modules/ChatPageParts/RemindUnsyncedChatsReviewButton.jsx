import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useLastRemindedUnsyncedChats } from "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { MiniActionButton } from "../components/buttons/MiniActionButton.jsx";
import { RemindUnsyncedChatsDismissButton } from "./RemindUnsyncedChatsReviewButtonElements.jsx";
export function RemindUnsyncedChatsReviewButton({
  cloudTokenPayload,
  onReview,
}) {
  const { syncDetails } = useSession();
  const [lastRemindedUnsyncedChats, setLastRemindedUnsyncedChats] =
    useLastRemindedUnsyncedChats(0);
  const [isReminderDue, setIsReminderDue] = useState(false);
  useEffect(() => {
    if (Date.now() - (lastRemindedUnsyncedChats || 0) > 6048e5) {
      setIsReminderDue(true);
    } else {
      setIsReminderDue(false);
    }
  }, [lastRemindedUnsyncedChats]);
  if (
    cloudTokenPayload?.user &&
    syncDetails?.unsyncedChats?.length &&
    isReminderDue
  ) {
    return (
      <Stack padding="2" textSize="xs">
        <WrappingRow align="center" gap="2">
          <span>⚠️</span>
          <Paragraph tone="warning" minZero grow>
            <Trans
              id="vu7M43"
              /* {0} chats could not be synced. Your local copies are still available. */ values={{
                0: syncDetails.unsyncedChats.length,
              }}
            />{" "}
          </Paragraph>
          <MiniActionButton
            data-element-id="remind-unsynced-chats-review-button"
            onClick={onReview}
            className="ms-auto flex-shrink-0"
          >
            <span>
              <Trans id="qIFm9t" /* Review Chats */ />
            </span>
          </MiniActionButton>
          <RemindUnsyncedChatsDismissButton
            data-element-id="remind-unsynced-chats-dismiss-button"
            onClick={() => {
              setLastRemindedUnsyncedChats(Date.now());
            }}
          >
            <CloseIcon className="w-4 h-4" />
          </RemindUnsyncedChatsDismissButton>
        </WrappingRow>
      </Stack>
    );
  }
  return null;
}
