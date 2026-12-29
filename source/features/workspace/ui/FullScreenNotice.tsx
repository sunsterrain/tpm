import type { ComponentProps } from "react";

export function FullScreenNotice(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 p-6 bg-gray-100 min-h-screen"
      {...props}
    />
  );
}
