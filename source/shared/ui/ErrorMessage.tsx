import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

type ErrorMessageProps = ComponentProps<"p"> & { scale?: "xs" | "sm" };

// A paragraph that reports an error.
export function ErrorMessage({ scale = "sm", className, ...props }: ErrorMessageProps) {
  const sizeClass = scale === "xs" ? "text-xs" : "text-sm";
  return <p className={joinClassNames("text-red-500", sizeClass, className)} {...props} />;
}
