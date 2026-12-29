import type { ComponentProps } from "react";

export function RecordingControlPill(props: ComponentProps<"div">) {
  return (
    <div
      className="inline-flex items-center justify-center p-6 rounded-full space-x-2 transition-all bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 hover:bg-gray-200"
      {...props}
    />
  );
}
