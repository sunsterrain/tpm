import { useComposerModel, useMessageActions, useChatPanels } from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { ToolCallDetails } from "../conversation/ToolCallDetails.jsx";

/** What a plugin was asked and what it answered. */
export function ToolCallDialog() {
  const { lookupPluginByCallParam } = useComposerModel();
  const { getToolResultMessage } = useMessageActions();
  const { openedToolCall, setOpenedToolCall } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-tool-call-detail-dialog"
      open={openedToolCall}
      setOpen={setOpenedToolCall}
      size="xl"
      position="top"
    >
      {openedToolCall ? (
        <ToolCallDetails
          toolCall={openedToolCall?.toolCall}
          lookupPluginByCallParam={lookupPluginByCallParam}
          getToolResultMessage={getToolResultMessage}
        />
      ) : null}
    </AppDialog>
  );
}
