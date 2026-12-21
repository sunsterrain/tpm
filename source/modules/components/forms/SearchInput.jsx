export function SearchInput(props) {
  return (
    <input
      data-element-id="search-input"
      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-2 py-2 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 dark:bg-zinc-800 text-base md:text-sm"
      {...props}
    />
  );
}
