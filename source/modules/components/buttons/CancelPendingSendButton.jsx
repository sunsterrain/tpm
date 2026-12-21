export function CancelPendingSendButton(props) {
  return (
    <button
      data-element-id="cancel-pending-send-button"
      className="antialiased h-9 rounded-lg justify-center items-center gap-1.5 inline-flex text-center text-sm font-semibold leading-5 focus-visible:outline-offset-2 transition-colors rounded-s-none !px-0 w-9 aspect-square border-s border-slate-300 text-slate-600 hover:bg-black/5 active:bg-black/10 focus-visible:outline-slate-500 dark:border-neutral-700 dark:text-slate-300 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"
      {...props}
    />
  );
}
