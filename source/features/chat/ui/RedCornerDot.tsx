import type { ComponentProps } from "react";

export function RedCornerDot(props: ComponentProps<"span">) {
  return <span className="w-2 h-2 rounded-full absolute bg-red-500 bottom-0 end-0" {...props} />;
}
