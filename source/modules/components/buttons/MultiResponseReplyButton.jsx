export function MultiResponseReplyButton(props) {
  return (
    <button
      data-element-id="multi-response-reply-button"
      className="text-gray-500 font-semibold hover:underline text-sm inline-flex items-center justify-start gap-2 disabled:hover:no-underline disabled:opacity-50 disabled:cursor-default"
      {...props}
    />
  );
}
