export function ChatMinimapMessageButton(props) {
  return (
    <button
      data-element-id="chat-minimap-message-button"
      className="text-slate-700 dark:text-slate-100 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/20 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-[10px] gap-x-2 w-full text-start flex items-center p-2 text-sm cursor-pointer truncate"
      {...props}
    />
  );
}
