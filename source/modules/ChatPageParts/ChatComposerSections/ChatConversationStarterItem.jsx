import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
export function ChatConversationStarterItem({
  appendReplyAndSubmit,
  focusTextInput,
  ensureReadyToSend,
  conversationStarter,
  handleMessageContentUpdate,
}) {
  return (
    <SplitRow
      data-element-id="chat-conversation-starter-item"
      data-element-key={conversationStarter.id}
      onClick={() => {
        if (ensureReadyToSend()) {
          appendReplyAndSubmit(conversationStarter.text || "");
        }
      }}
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
    >
      <CenteredRow gap="2">
        <span className="line-clamp-2">{conversationStarter.text}</span>
      </CenteredRow>
      <IconButton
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
        variant="menu"
        rounded="lg"
        layout="inlineCenter"
        transition="colors"
        box="square"
        compactFrom="medium"
        opacity="none"
        outlineColor="blue"
        className="group-hover:opacity-100 ring-1 ring-slate-400 dark:ring-white/20"
      >
        <EditPencilIcon className="w-4 h-4" />
      </IconButton>
    </SplitRow>
  );
}
