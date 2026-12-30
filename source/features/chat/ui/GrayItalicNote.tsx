import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GrayItalicNote({ className, ...props }: ComponentProps<"i">) {
  return <i className={joinClassNames("text-gray-500 text-xs", className)} {...props} />;
}
