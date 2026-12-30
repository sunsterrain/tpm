import type { ComponentProps } from "react";
import { joinClassNames } from "../utils/joinClassNames.ts";

// An underlined blue link inside a sentence.
// Every other prop goes to Text, so spacing and size are props here too.
export function InlineLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={joinClassNames(
        "text-blue-600 font-medium dark:text-blue-400 underline",
        className,
      )}
      {...props}
    />
  );
}
