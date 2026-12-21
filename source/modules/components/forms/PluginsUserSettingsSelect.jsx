export function PluginsUserSettingsSelect(props) {
  return (
    <select
      data-element-id="plugins-user-settings-select"
      className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
      {...props}
    />
  );
}
