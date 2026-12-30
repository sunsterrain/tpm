import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

// Text on a yellow marker background.
// Every other prop goes to Text.
export function HighlightedText({ className, ...props }: ComponentProps<"span">) {
  return <span className={joinClassNames("bg-yellow-100", className)} {...props} />;
}
