export function PluginsManagerShareButton(props) {
  return (
    <button
      data-element-id="plugins-manager-share-button"
      className="aspect-square focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2"
      {...props}
    />
  );
}
