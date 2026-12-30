import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TrailingLinkButton({ className, ...props }: ComponentProps<"button">) {
  return <button className={joinClassNames("text-blue-500 ms-auto block", className)} {...props} />;
}
