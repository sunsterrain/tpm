import type { ComponentProps } from "react";

export function ShareFieldLabel(props: ComponentProps<"label">) {
  return <label className="mb-1.5 block text-sm font-medium" {...props} />;
}
