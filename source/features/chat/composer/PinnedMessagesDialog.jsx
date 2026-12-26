import { useChatSession, useChatPanels } from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { PinnedMessages } from "./PinnedMessages.jsx";
import { PinnedMessagesHeading } from "./ChatSpaceBackgroundElements.jsx";

/** The pinned messages of the chat. */
export function PinnedMessagesDialog() {
  const { messages } = useChatSession();
  const { dialogs } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-pinned-messages-dialog"
      open={dialogs.pinnedMessages.isOpen}
      setOpen={dialogs.pinnedMessages.setOpen}
      size="lg"
    >
      <PinnedMessagesHeading>
        <Trans id="AURbCJ" /* Pinned Messages */ />
      </PinnedMessagesHeading>
      <PinnedMessages />
    </AppDialog>
  );
}
