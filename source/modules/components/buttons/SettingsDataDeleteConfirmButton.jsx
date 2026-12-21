export function SettingsDataDeleteConfirmButton(props) {
  return (
    <button
      data-element-id="settings-data-delete-confirm-button"
      className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 disabled:cursor-default transition-colors"
      {...props}
    />
  );
}
