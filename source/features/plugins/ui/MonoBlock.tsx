import type { ComponentProps } from "react";

export function MonoBlock(props: ComponentProps<"div">) {
  return (
    <div className="font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm" {...props} />
  );
}
