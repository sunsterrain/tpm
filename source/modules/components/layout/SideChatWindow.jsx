export function SideChatWindow(props) {
  return (
    <div
      data-element-id="side-chat-window"
      className="fixed bg-white border border-gray-300 rounded-2xl shadow-lg z-[200] overflow-hidden flex items-center justify-center flex-col dark:bg-black dark:border-gray-600"
      {...props}
    />
  );
}
