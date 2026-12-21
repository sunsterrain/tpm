export function ChatPromptPreviewUseButton(props) {
  return (
    <button
      data-element-id="chat-prompt-preview-use-button"
      className="text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 py-2.5 px-4 rounded-xl antialiased justify-center items-center gap-1.5 inline-flex text-center text-sm sm:text-base font-semibold leading-normal disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors"
      {...props}
    />
  );
}
