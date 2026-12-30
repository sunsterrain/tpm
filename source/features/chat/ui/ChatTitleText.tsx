import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ChatTitleText({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "text-slate-900 dark:text-white text-sm truncate max-w-[200px] [unicode-bidi:plaintext]",
        className,
      )}
      {...props}
    />
  );
}
