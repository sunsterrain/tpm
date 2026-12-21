export function CustomModelJsonTextarea(props) {
  return (
    <textarea
      data-element-id="custom-model-json-textarea"
      className="block w-full p-4 text-sm font-mono bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 placeholder:opacity-50 focus:ring-blue-600 focus:ring-2 focus:ring-inset border-none rounded-xl leading-6"
      {...props}
    />
  );
}
