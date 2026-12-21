export function TextSelectionQuoteButton(props) {
  return (
    <button
      data-element-id="text-selection-quote-button"
      className="flex min-h-8 touch-manipulation items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-900/10 active:bg-slate-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-white/10 dark:active:bg-white/15"
      {...props}
    />
  );
}
