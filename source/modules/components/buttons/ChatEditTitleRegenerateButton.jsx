export function ChatEditTitleRegenerateButton(props) {
  return (
    <button
      data-element-id="chat-edit-title-regenerate-button"
      className="disabled:bg-transparent disabled:animate-spin disabled:opacity-50 disabled:cursor-not-allowed p-2 aspect-square rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15 transition-colors flex items-center justify-center gap-1.5"
      {...props}
    />
  );
}
