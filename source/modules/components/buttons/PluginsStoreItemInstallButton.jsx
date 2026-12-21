export function PluginsStoreItemInstallButton(props) {
  return (
    <button
      data-element-id="plugins-store-item-install-button"
      className="hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 border-slate-400 dark:border-slate-600 px-3 h-9 text-sm font-semibold flex items-center justify-center gap-2 border rounded-lg"
      {...props}
    />
  );
}
