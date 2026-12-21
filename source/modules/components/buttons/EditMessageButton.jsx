export function EditMessageButton(props) {
  return (
    <button
      data-element-id="edit-message-button"
      className="w-9 h-9 rounded-lg text-slate-900 dark:text-white enabled:hover:bg-slate-900/20  enabled:active:bg-slate-900/25 dark:enabled:hover:bg-white/20 dark:enabled:active:bg-white/25 transition-all flex overflow-hidden items-center justify-center disabled:opacity-30"
      {...props}
    />
  );
}
