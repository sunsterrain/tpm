export function FinalizePromptInput(props) {
  return (
    <textarea
      data-element-id="finalize-prompt-input"
      className="w-full border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl p-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 font-normal leading-normal"
      {...props}
    />
  );
}
