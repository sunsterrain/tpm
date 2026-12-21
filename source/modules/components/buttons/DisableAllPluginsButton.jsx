export function DisableAllPluginsButton(props) {
  return (
    <button
      data-element-id="disable-all-plugins-button"
      className="flex-none w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400 disabled:cursor-default"
      {...props}
    />
  );
}
