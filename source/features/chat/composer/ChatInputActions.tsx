import { ComposerActions } from "./ComposerActions.tsx";
import { SendControls } from "./SendControls.tsx";
import { ChatInputActionsRow } from "./ChatInputActionsRow.tsx";

export function ChatInputActions() {
  return (
    <ChatInputActionsRow data-element-id="chat-input-actions">
      <ComposerActions />
      <SendControls />
    </ChatInputActionsRow>
  );
}
