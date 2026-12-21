export function SplitButtonMenuItem(props) {
  return (
    <button
      data-element-id="split-button-menu-item"
      className="w-full rounded-lg text-slate-900 px-2 py-2 text-base flex items-center justify-start gap-2 whitespace-nowrap hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      {...props}
    />
  );
}
