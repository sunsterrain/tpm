export function DisclosureGroup(props) {
  return <details className="group no-marker" {...props} />;
}
export function DisclosureSummary(props) {
  return (
    <summary
      className="cursor-default flex w-full items-center gap-1.5 rounded-md px-2 py-2 text-start text-base font-semibold text-slate-900 dark:text-white"
      {...props}
    />
  );
}
