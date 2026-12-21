export function InfoCard(props) {
  return (
    <div
      className="gap-2 p-4 bg-slate-50 dark:bg-white/10 flex flex-col rounded-xl"
      {...props}
    />
  );
}
export function BorderedCard(props) {
  return (
    <div
      className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow"
      {...props}
    />
  );
}
export function KeyboardKey(props) {
  return (
    <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2" {...props} />
  );
}
export function IconBadge(props) {
  return (
    <span
      className="w-5 h-5 block bg-slate-900/10 p-0.5 rounded-md"
      {...props}
    />
  );
}
export function PillBadge(props) {
  return (
    <div
      className="w-fit flex items-center justify-center gap-2 px-3 py-1 rounded-full ring-1 ring-slate-300 text-sm font-medium"
      {...props}
    />
  );
}
