export function ArtifactCardButton(props) {
  return (
    <button
      data-element-id="artifact-card-button"
      className="flex w-72 max-w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 text-start text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-white/25 dark:hover:bg-white/10"
      {...props}
    />
  );
}
