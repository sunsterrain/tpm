import type { ComponentProps } from "react";

export function StorageGaugeTrack(props: ComponentProps<"div">) {
  return (
    <div className="my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative" {...props} />
  );
}
