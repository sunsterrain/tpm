export function DarkModeButton(props) {
  return (
    <button
      data-element-id="dark-mode-button"
      className="cursor-default bg-white/20 text-white group flex items-center justify-center rounded-md px-2 py-1 text-xs hover:bg-white/40 transition-all space-x-2"
      {...props}
    />
  );
}
