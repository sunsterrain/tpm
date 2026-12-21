export function InMessagePlayButton(props) {
  return (
    <button
      data-element-id="in-message-play-button"
      className="dark:border-slate-600 dark:text-white dark:hover:bg-white/5 dark:active:bg-white/10 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-4 focus-visible:outline-slate-500 text-slate-900 tts-play-button ps-2.5 pe-3.5 h-9 rounded-lg border border-slate-400 text-center text-sm font-semibold leading-5 flex items-center justify-center gap-x-1.5 transition-all"
      {...props}
    />
  );
}
