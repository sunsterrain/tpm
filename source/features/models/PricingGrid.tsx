import type { ComponentProps } from "react";

export function PricingGrid(props: ComponentProps<"div">) {
  return <div className="grid grid-cols-3 gap-4 w-full max-w-md" {...props} />;
}
