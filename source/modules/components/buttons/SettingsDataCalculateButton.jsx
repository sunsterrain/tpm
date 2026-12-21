export function SettingsDataCalculateButton(props) {
  return (
    <button
      data-element-id="settings-data-calculate-button"
      className="text-blue-500 font-semibold hover:underline inline-flex items-center justify-start gap-2 disabled:text-gray-500 disabled:hover:no-underline"
      {...props}
    />
  );
}
