import type { ComponentProps } from "react";

export function ChatTitleText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-slate-900 dark:text-white text-sm truncate max-w-[200px] [unicode-bidi:plaintext]"
      {...props}
    />
  );
}
