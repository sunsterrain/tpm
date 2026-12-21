export function CloudFilesBulkRestoreButton(props) {
  return (
    <button
      data-element-id="cloud-files-bulk-restore-button"
      className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-green-600/80 active:bg-green-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-green-600 text-white justify-center items-center inline-flex focus-visible:outline-green-600 focus-visible:outline-offset-2 overflow-hidden relative"
      {...props}
    />
  );
}
