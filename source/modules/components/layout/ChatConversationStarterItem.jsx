export function ChatConversationStarterItem(props) {
  return (
    <div
      data-element-id="chat-conversation-starter-item"
      className="text-slate-900 dark:text-white bg-slate-900/5 hover:bg-slate-900/10 dark:hover:bg-white/10 dark:bg-white/5 transition-colors w-full rounded-lg line-clamp-2 py-2 px-3 text-sm text-start flex items-center justify-between gap-2 cursor-pointer group"
      {...props}
    />
  );
}
