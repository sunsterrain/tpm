import type { ConversationStarter } from "../../../shared/types";

import { i18n } from "@lingui/core";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";

import type { ComponentProps } from "react";

function ChatConversationStarterItemFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center text-slate-900 dark:text-white hover:bg-slate-900/10 dark:hover:bg-white/10 bg-slate-900/5 transition-colors dark:bg-white/5 w-full rounded-lg line-clamp-2 py-2 px-3 text-sm text-start gap-2 cursor-pointer group"
      {...props}
    />
  );
}

function ChatConversationStarterEditButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      className="rounded-lg inline-flex items-center justify-center transition-colors aspect-square md:p-1 md:rounded-md opacity-0 focus-visible:outline-blue-600 group-hover:opacity-100 ring-1 ring-slate-400 dark:ring-white/20"
      {...props}
    />
  );
}

interface ChatConversationStarterItemProps {
  appendReplyAndSubmit: (value: string) => void;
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
      <div className="flex items-center justify-center gap-2">
        <span className="line-clamp-2">{conversationStarter.text}</span>
      </div>
      <ChatConversationStarterEditButton
        data-element-id="chat-conversation-starter-edit-button"
        aria-label={i18n._("Edit conversation starter")}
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
