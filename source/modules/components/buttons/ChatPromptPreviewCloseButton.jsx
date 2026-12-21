export function ChatPromptPreviewCloseButton(props) {
  return (
    <button
      data-element-id="chat-prompt-preview-close-button"
      className="focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
      {...props}
    />
  );
}
