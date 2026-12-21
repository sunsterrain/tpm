export function ChatPinnedMessageItem(props) {
  return (
    <div
      data-element-id="chat-pinned-message-item"
      className={
        "my-4 relative hover:first:[&>div]:bg-[unset] bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer\n                    dark:bg-zinc-800 dark:hover:bg-zinc-600\n                  "
      }
      {...props}
    />
  );
}
