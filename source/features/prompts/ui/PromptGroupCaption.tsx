import type { ComponentProps } from "react";

export function PromptGroupCaption(props: ComponentProps<"p">) {
  return (
    <p
      className="flex items-center gap-2 text-sm cursor-default text-gray-500 font-semibold"
      {...props}
    />
  );
}
