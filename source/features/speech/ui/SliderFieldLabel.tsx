import type { ComponentProps } from "react";

export function SliderFieldLabel(props: ComponentProps<"label">) {
  return (
    <label className="font-semibold shrink-0 flex items-center justify-between gap-2" {...props} />
  );
}
