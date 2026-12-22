export function PlatformShortcut({ children }) {
  if (typeof children != "string") {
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
