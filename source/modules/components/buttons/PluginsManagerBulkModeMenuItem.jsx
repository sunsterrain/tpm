export function PluginsManagerBulkModeMenuItem(props) {
  return (
    <button
      data-element-id="plugins-manager-bulk-mode-menu-item"
      className="disabled:hover:bg-transparent disabled:text-neutral-400 dark:disabled:text-neutral-500 w-full rounded-lg text-slate-900 px-2 py-2 text-base flex items-center justify-start gap-2 hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      {...props}
    />
  );
}
