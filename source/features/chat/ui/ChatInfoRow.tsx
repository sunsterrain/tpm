import type { ComponentProps } from "react";

export function ChatInfoRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap text-sm items-center gap-2 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}
