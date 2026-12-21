export function ChatRightPanelResizeButton(props) {
  return (
    <div
      data-element-id="chat-right-panel-resize-button"
      className="absolute inset-y-0 start-0 z-20 hidden w-1.5 touch-none cursor-col-resize lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
      {...props}
    />
  );
}
