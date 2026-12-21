export function RangeInput(props) {
  return (
    <input
      className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
      {...props}
    />
  );
}
export function DarkTextInput(props) {
  return (
    <input
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"
      {...props}
    />
  );
}
export function TextInput(props) {
  return (
    <input
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700"
      {...props}
    />
  );
}
export function HiddenInput(props) {
  return <input className="hidden" {...props} />;
}
export function FilledTextInput(props) {
  return (
    <input
      className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
      {...props}
    />
  );
}
