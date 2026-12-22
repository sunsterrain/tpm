export function OptionMenuButton(props) {
  return (
    <button
      className="text-start flex-1 text-sm font-normal antialiased data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-2 flex items-center gap-x-2 truncate"
      {...props}
    />
  );
}
