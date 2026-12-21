export function DividerLine(props) {
  return (
    <hr className="flex-1 border-slate-200 dark:border-white/10" {...props} />
  );
}
export function DividedColumn(props) {
  return (
    <div
      className="flex flex-col divide-y divide-slate-900/5 dark:divide-white/5"
      {...props}
    />
  );
}
