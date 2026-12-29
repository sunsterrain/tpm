import type { ComponentProps } from "react";

export function CornerModelIcon(props: ComponentProps<"span">) {
  return <span className="absolute -bottom-2 -end-2" {...props} />;
}
