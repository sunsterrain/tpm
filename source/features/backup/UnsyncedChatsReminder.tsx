import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { useLastRemindedUnsyncedChats } from "./syncPreferences.ts";
import { useSession } from "../../services/sync/Session.ts";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { MiniActionButton } from "../../shared/ui/buttons/MiniActionButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MouseEventHandler } from "react";

function RemindUnsyncedChatsDismissButton(props: ButtonProps) {
  return (
    <Button
      cursor="default"
      tone="whiteFaint"
      className="hover:text-red-500"
      transition="all"
      layout="rowCenter"
      noShrink
      {...props}
    />
  );
}

interface UnsyncedChatsReminderProps {
  cloudTokenPayload: any;
  onReview: MouseEventHandler<HTMLButtonElement>;
}

export function UnsyncedChatsReminder({ cloudTokenPayload, onReview }: UnsyncedChatsReminderProps) {
  const { syncDetails } = useSession();
  const [lastRemindedUnsyncedChats, setLastRemindedUnsyncedChats] = useLastRemindedUnsyncedChats(0);
  const [isReminderDue, setIsReminderDue] = useState(false);
  useEffect(() => {
    if (Date.now() - (lastRemindedUnsyncedChats || 0) > 604_800_000) {
      setIsReminderDue(true);
    } else {
      setIsReminderDue(false);
    }
  }, [lastRemindedUnsyncedChats]);
  if (cloudTokenPayload?.user && syncDetails?.unsyncedChats?.length && isReminderDue) {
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
            ms="auto"
            shrinkNone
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
            <CloseIcon size="4" />
          </RemindUnsyncedChatsDismissButton>
        </WrappingRow>
      </Stack>
    );
  }
  return null;
}
