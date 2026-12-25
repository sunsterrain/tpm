import {} from "./context/composerContexts.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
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
