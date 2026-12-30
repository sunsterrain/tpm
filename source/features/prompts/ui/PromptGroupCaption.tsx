import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PromptGroupCaption({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold",
        className,
      )}
      {...props}
    />
  );
}
