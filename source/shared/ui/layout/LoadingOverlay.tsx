import type { ComponentProps } from "react";

export function LoadingOverlay(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center w-full absolute h-full top-0 start-0"
      {...props}
    />
  );
}
