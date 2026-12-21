export function TableViewerBackdropPanel(props) {
  return (
    <div
      data-element-id="table-viewer-backdrop-panel"
      className="flex min-h-0 flex-1 p-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform duration-200 ease-out group-data-[closed]:scale-95 motion-reduce:duration-0 sm:p-6"
      {...props}
    />
  );
}
