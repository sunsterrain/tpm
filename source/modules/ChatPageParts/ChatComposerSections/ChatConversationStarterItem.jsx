import { Stack } from "../../components/ui/Stack.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
export function ChatConversationStarterItem({
  appendReplyAndSubmit,
  callback17,
  callback33,
  conversationStarter,
  handleMessageContentUpdate,
}) {
  return (
    <Stack
      data-element-id="chat-conversation-starter-item"
      data-element-key={conversationStarter.id}
      onClick={() => {
        callback33() && appendReplyAndSubmit(conversationStarter.text || "");
      }}
      className="text-slate-900 dark:text-white bg-slate-900/5 hover:bg-slate-900/10 dark:hover:bg-white/10 dark:bg-white/5 transition-colors"
      fullWidth
      rounded="lg"
      extraClassName="line-clamp-2"
      py="2"
      px="3"
      textSize="sm"
      textAlign="start"
      layout="row"
      align="center"
      justify="between"
      gap="2"
      cursor="pointer"
      group
    >
      <Stack layout="row" align="center" justify="center" gap="2">
        <span className="line-clamp-2">{conversationStarter.text}</span>
      </Stack>
      <button
        data-element-id="chat-conversation-starter-edit-button"
        aria-label={CoreI18n._({
          id: "_t9Hiz",
        })}
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
          handleMessageContentUpdate(conversationStarter.text);
          callback17(true);
        }}
        data-tooltip-id="starter-tooltip"
        className="group-hover:opacity-100 opacity-0 ring-1 ring-slate-400 dark:ring-white/20 justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      >
        <EditPencilIcon className="w-4 h-4" />
      </button>
    </Stack>
  );
}
