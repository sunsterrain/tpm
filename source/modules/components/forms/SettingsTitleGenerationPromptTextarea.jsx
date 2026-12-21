export function SettingsTitleGenerationPromptTextarea(props) {
  return (
    <textarea
      data-element-id="settings-title-generation-prompt-textarea"
      className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
      {...props}
    />
  );
}
