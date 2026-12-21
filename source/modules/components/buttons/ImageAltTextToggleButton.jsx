export function ImageAltTextToggleButton(props) {
  return (
    <button
      data-element-id="image-alt-text-toggle-button"
      className="bg-gray-500/50 text-white font-semibold text-xs px-2 py-1 rounded-md absolute start-2 bottom-2 hover:bg-gray-500 active:bg-gray-600 transition-colors z-20"
      {...props}
    />
  );
}
