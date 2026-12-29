import type { ComponentProps } from "react";

export function SyncedDot(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center"
      {...props}
    />
  );
}
