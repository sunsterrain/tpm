export function LoginSendEmailButton(props) {
  return (
    <button
      data-element-id="login-send-email-button"
      className="flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
      {...props}
    />
  );
}
