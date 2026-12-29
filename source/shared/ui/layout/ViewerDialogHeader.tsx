import type { ComponentProps } from "react";

export function ViewerDialogHeader(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center shrink-0 gap-2 px-3 pb-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] sm:gap-3 sm:px-4"
      {...props}
    />
  );
}
