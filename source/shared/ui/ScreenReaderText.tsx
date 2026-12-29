import type { ComponentProps } from "react";

// Text that only screen readers announce.
// Every other prop goes to Text.
export function ScreenReaderText(props: ComponentProps<"span">) {
  return <span className="sr-only" {...props} />;
}
