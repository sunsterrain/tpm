export function CloudStorageBuyButton(props) {
  return (
    <button
      data-element-id="cloud-storage-buy-button"
      className="ms-auto gap-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-blue-600/80 active:bg-blue-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-blue-600 text-white justify-center items-center inline-flex focus-visible:outline-blue-600 focus-visible:outline-offset-2 overflow-hidden relative"
      {...props}
    />
  );
}
