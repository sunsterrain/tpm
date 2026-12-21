export function SendButton(props) {
  return (
    <button
      data-element-id="send-button"
      className="antialiased inline-flex h-9 items-center justify-center gap-1.5 rounded-s-lg px-3 text-sm font-medium leading-5 text-slate-600 dark:text-slate-300 sm:px-3.5"
      {...props}
    />
  );
}
