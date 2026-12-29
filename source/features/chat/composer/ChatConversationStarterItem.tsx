import { Text } from "../../../shared/ui/Text.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { i18n } from "@lingui/core";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import {
  ChatConversationStarterEditButton,
  ChatConversationStarterItemFrame,
} from "./ChatConversationStarterItemElements.tsx";

interface ChatConversationStarterItemProps {
  appendReplyAndSubmit: (value: any) => void;
  focusTextInput: (value: boolean) => void;
  ensureReadyToSend: () => any;
  conversationStarter: any;
  handleMessageContentUpdate: (text: string | null | undefined) => void;
}

export function ChatConversationStarterItem({
  appendReplyAndSubmit,
  focusTextInput,
  ensureReadyToSend,
  conversationStarter,
  handleMessageContentUpdate,
}: ChatConversationStarterItemProps) {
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
        <Text lineClamp="2">{conversationStarter.text}</Text>
      </CenteredRow>
      <ChatConversationStarterEditButton
        data-element-id="chat-conversation-starter-edit-button"
        aria-label={i18n._({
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
        <EditPencilIcon size="4" />
      </ChatConversationStarterEditButton>
    </ChatConversationStarterItemFrame>
  );
}
