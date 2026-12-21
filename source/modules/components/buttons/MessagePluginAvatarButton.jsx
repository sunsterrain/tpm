export function MessagePluginAvatarButton(props) {
  return (
    <button
      data-element-id="message-plugin-avatar-button"
      className="flex w-8 h-8 bg-gray-200 rounded-full flex-none items-center justify-center text-gray-500 transition-all group active:bg-gray-200 dark:bg-gray-600 overflow-hidden"
      {...props}
    />
  );
}
