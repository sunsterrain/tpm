export function SkillsStoreItemInstallButton(props) {
  return (
    <button
      data-element-id="skills-store-item-install-button"
      className="hover:bg-slate-900/20 active:bg-slate-900/25 disabled:bg-transparent disabled:cursor-default disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 px-3 h-9 text-sm font-semibold flex items-center justify-center gap-2 border rounded-lg whitespace-nowrap"
      {...props}
    />
  );
}
