export function PlatformShortcut({ children }) {
  if ("string" != typeof children) {
    console.error("Error: children must be a string. Received: ", children);
    return children;
  }
  let value = navigator.platform?.toUpperCase().includes("MAC");
  return window.innerWidth < 768
    ? null
    : value
      ? children
      : children.replace("⌘", "⌃");
}
