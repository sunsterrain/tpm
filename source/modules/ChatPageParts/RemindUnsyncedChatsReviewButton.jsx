import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useLastRemindedUnsyncedChats } from "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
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
          <ActionButton
            data-element-id="remind-unsynced-chats-review-button"
            onClick={onReview}
            gap="2"
            transition="colors"
            scale="xs"
            padding="mini"
            cursor="default"
            className="ms-auto flex-shrink-0"
          >
            <span>
              <Trans id="qIFm9t" /* Review Chats */ />
            </span>
          </ActionButton>
          <Button
            data-element-id="remind-unsynced-chats-dismiss-button"
            onClick={() => {
              setLastRemindedUnsyncedChats(Date.now());
            }}
            cursor="default"
            tone="whiteFaint"
            className="hover:text-red-500"
            transition="all"
            layout="rowCenter"
            noShrink
          >
            <CloseIcon className="w-4 h-4" />
          </Button>
        </WrappingRow>
      </Stack>
    );
  }
  return null;
}
