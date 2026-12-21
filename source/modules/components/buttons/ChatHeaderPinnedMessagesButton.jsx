export function ChatHeaderPinnedMessagesButton(props) {
  return (
    <button
      data-element-id="chat-header-pinned-messages-button"
      className="relative inline-flex items-center justify-center rounded-lg h-9 transition-all group font-semibold text-xs w-9 aspect-square dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white"
      {...props}
    />
  );
}
