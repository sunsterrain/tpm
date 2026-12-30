import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function LinkIconButton({ className, ...props }: ComponentProps<"button">) {
  return <button className={joinClassNames("text-blue-500 flex-shrink-0", className)} {...props} />;
}
