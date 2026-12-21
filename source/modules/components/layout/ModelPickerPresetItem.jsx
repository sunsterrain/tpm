export function ModelPickerPresetItem(props) {
  return (
    <div
      data-element-id="model-picker-preset-item"
      className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
      {...props}
    />
  );
}
