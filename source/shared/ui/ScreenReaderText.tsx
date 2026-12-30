import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

// Text that only screen readers announce.
// Every other prop goes to Text.
export function ScreenReaderText({ className, ...props }: ComponentProps<"span">) {
  return <span className={joinClassNames("sr-only", className)} {...props} />;
}
