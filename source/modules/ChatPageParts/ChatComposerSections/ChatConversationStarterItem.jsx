import { CenteredRow } from "../../components/ui/CenteredRow.jsx";

import { i18n as CoreI18n } from "@lingui/core";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import {
  ChatConversationStarterEditButton,
  ChatConversationStarterItemFrame,
} from "./ChatConversationStarterItemElements.jsx";
export function ChatConversationStarterItem({
  appendReplyAndSubmit,
  focusTextInput,
  ensureReadyToSend,
  conversationStarter,
  handleMessageContentUpdate,
}) {
  return (
    <ChatConversationStarterItemFrame
      data-element-id="chat-conversation-starter-item"
      data-element-key={conversationStarter.id}
      onClick={() => {
        if (ensureReadyToSend()) {
          appendReplyAndSubmit(conversationStarter.text || "");
        }
      }}
    >
      <CenteredRow gap="2">
        <span className="line-clamp-2">{conversationStarter.text}</span>
      </CenteredRow>
      <ChatConversationStarterEditButton
        data-element-id="chat-conversation-starter-edit-button"
        aria-label={CoreI18n._({
          id: "_t9Hiz" /* Edit conversation starter */,
        })}
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
          handleMessageContentUpdate(conversationStarter.text);
          focusTextInput(true);
        }}
        data-tooltip-id="starter-tooltip"
      >
        <EditPencilIcon className="w-4 h-4" />
      </ChatConversationStarterEditButton>
    </ChatConversationStarterItemFrame>
  );
}
