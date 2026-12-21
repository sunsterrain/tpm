export function MemoryItem(props) {
  return (
    <li
      data-element-id="memory-item"
      className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}
