export function AgentsPinnedUnpinButton(props) {
  return (
    <button
      data-element-id="agents-pinned-unpin-button"
      className="top-1 end-1 absolute p-0.5 rounded-full hover:bg-slate-900/10 active:bg-slate-900/25 text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 items-center justify-center flex"
      {...props}
    />
  );
}
