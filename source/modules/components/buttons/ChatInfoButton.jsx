export function ChatInfoButton(props) {
  return (
    <button
      data-element-id="chat-info-button"
      className="aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10 gap-2 h-9 w-auto px-2 rounded-lg text-slate-900 dark:text-white inline-flex items-center justify-center shrink-0 relative dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      {...props}
    />
  );
}
