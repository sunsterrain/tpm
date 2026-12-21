export function ImageUploadButton(props) {
  return (
    <button
      data-element-id="image-upload-button"
      className="disabled:text-neutral-400 disabled:hover:bg-transparent dark:disabled:text-neutral-500 data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-fit rounded-[10px] flex items-center gap-2 px-2 py-2.5 sm:text-sm font-normal text-base active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors shrink-0 disabled:events-none"
      {...props}
    />
  );
}
