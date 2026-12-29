import type { ConversationStarter } from "../../../shared/types";
import { Text } from "../../../shared/ui/Text.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { i18n } from "@lingui/core";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

function ChatConversationStarterItemFrame(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      tone="strong"
      highlight="glassSoft"
      fill="inkFaint"
      transition="colors"
      className="dark:bg-white/5"
      fullWidth
      rounded="lg"
      extraClassName="line-clamp-2"
      py="2"
      px="3"
      textSize="sm"
      textAlign="start"
      gap="2"
      cursor="pointer"
      group
      {...props}
    />
  );
}

function ChatConversationStarterEditButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      rounded="lg"
      layout="inlineCenter"
      transition="colors"
      box="square"
      compactFrom="medium"
      opacity="none"
      outlineColor="blue"
      className="group-hover:opacity-100 ring-1 ring-slate-400 dark:ring-white/20"
      {...props}
    />
  );
}

interface ChatConversationStarterItemProps {
  appendReplyAndSubmit: (value: any) => void;
  focusTextInput: (value: boolean) => void;
  ensureReadyToSend: () => any;
  conversationStarter: ConversationStarter;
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
