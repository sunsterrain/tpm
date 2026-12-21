export function SideChatCloseButton(props) {
  return (
    <button
      data-element-id="side-chat-close-button"
      className="absolute end-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full transition-colors cursor-pointer dark:hover:bg-gray-700"
      {...props}
    />
  );
}
