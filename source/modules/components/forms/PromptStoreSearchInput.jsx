export function PromptStoreSearchInput(props) {
  return (
    <input
      data-element-id="prompt-store-search-input"
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
      {...props}
    />
  );
}
