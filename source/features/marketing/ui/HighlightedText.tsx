import type { ComponentProps } from "react";

// Text on a yellow marker background.
// Every other prop goes to Text.
export function HighlightedText(props: ComponentProps<"span">) {
  return <span className="bg-yellow-100" {...props} />;
}
