import type { ComponentProps } from "react";

export function BoldCenteredError(props: ComponentProps<"div">) {
  return <div className="text-sm font-semibold text-red-500 text-center" {...props} />;
}
