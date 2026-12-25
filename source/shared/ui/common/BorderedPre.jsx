export function BorderedPre(props) {
  return (
    <pre
      className="bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]"
      {...props}
    />
  );
}
