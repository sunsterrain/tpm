import {} from "./context/composerContexts.ts";
import { ComposerActions } from "./ComposerActions.jsx";
import { SendControls } from "./SendControls.jsx";
import { ChatInputActionsRow } from "./ChatInputActionsRow.jsx";

export function ChatInputActions() {
  return (
    <ChatInputActionsRow data-element-id="chat-input-actions">
      <ComposerActions />
      <SendControls />
    </ChatInputActionsRow>
  );
}
