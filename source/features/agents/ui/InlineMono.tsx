import type { ComponentProps } from "react";

export function InlineMono(props: ComponentProps<"span">) {
  return (
    <span className="font-mono text-xs bg-gray-100 dark:bg-zinc-700 px-1 rounded" {...props} />
  );
}
