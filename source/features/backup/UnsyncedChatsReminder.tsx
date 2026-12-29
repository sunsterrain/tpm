import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { useLastRemindedUnsyncedChats } from "./syncPreferences.ts";
import { useSession } from "../../services/sync/Session.ts";
import { Trans } from "@lingui/react";
import { useEffect, useState, type MouseEventHandler } from "react";

import { MiniActionButton } from "../../shared/ui/buttons/MiniActionButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";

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
      <div className="p-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span>⚠️</span>
          <p className="text-orange-500 min-w-0 flex-1">
            <Trans
              id="{0, plural, one {# chat could not be synced. Your local copy is still available.} other {# chats could not be synced. Your local copies are still available.}}"
              values={{
                0: syncDetails.unsyncedChats.length,
              }}
            />{" "}
          </p>
          <MiniActionButton
            data-element-id="remind-unsynced-chats-review-button"
            onClick={onReview}
            className="ms-auto flex-shrink-0"
          >
            <span>
              <Trans id="Review Chats" />
            </span>
          </MiniActionButton>
          <Button
            className="cursor-default text-white/50 hover:text-red-500 transition-all flex items-center justify-center shrink-0"
            data-element-id="remind-unsynced-chats-dismiss-button"
            onClick={() => {
              setLastRemindedUnsyncedChats(Date.now());
            }}
          >
            <CloseIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }
  return null;
}
