export function AudioControlSettingsButton(props) {
  return (
    <button
      data-element-id="audio-control-settings-button"
      className="dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 w-9 h-9 rounded-lg inline-flex group-hover:inline-flex items-center justify-center sm:hidden"
      {...props}
    />
  );
}
