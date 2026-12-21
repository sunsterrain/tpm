export function CreateChatacter(props) {
  return (
    <button
      data-element-id="create-chatacter"
      className="text-white bg-blue-600 hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors py-2.5 text-center justify-center text-sm sm:text-base font-semibold leading-normal px-4 rounded-xl rounded-e-none inline-flex items-center gap-2 w-full flex-grow self-stretch whitespace-nowrap h-10"
      {...props}
    />
  );
}
