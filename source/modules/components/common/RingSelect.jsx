export function RingSelect(props) {
  return (
    <select
      className="block w-full rounded-lg border-0 py-2 ps-3 pe-10 text-slate-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-slate-200 dark:ring-white/20 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
      {...props}
    />
  );
}
