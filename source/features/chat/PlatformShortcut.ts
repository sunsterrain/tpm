import type { ReactNode } from "react";
export function PlatformShortcut({ children }: { children: ReactNode }) {
  if (typeof children != "string") {
    console.error("Error: children must be a string. Received: ", children);
    return children;
  }
  const hasMac = navigator.platform?.toUpperCase().includes("MAC");
  if (window.innerWidth < 768) return null;
  if (hasMac) {
    return children;
  }
  return children.replace("⌘", "⌃");
}
