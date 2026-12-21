export function ChatErrorRemoveAgentButton(props) {
  return (
    <button
      data-element-id="chat-error-remove-agent-button"
      className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
      {...props}
    />
  );
}
