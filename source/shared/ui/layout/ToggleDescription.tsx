import type { ComponentProps } from "react";

export function ToggleDescription(props: ComponentProps<"div">) {
  return <div className="w-full text-xs text-gray-500 ms-2" {...props} />;
}
