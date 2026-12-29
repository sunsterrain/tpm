import type { ComponentProps } from "react";

export function EmptyStateSampleCard(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-white dark:bg-zinc-800 flex items-center gap-2 rounded-xl px-3 py-2.5 border border-gray-100 shadow-sm dark:border-zinc-700"
      {...props}
    />
  );
}
