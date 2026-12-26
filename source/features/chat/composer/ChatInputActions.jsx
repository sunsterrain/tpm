import {} from "./context/composerContexts.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { ComposerActions } from "./ComposerActions.jsx";
import { SendControls } from "./SendControls.jsx";
import { ChatInputActionsRow } from "./ChatInputActionsRow.jsx";

export function ChatInputActions() {
  return (
    <ChatInputActionsRow className={joinClassNames()} data-element-id="chat-input-actions">
      <ComposerActions />
      <SendControls />
    </ChatInputActionsRow>
  );
}
