import type { ComponentProps } from "react";

export function FormFieldLabel(props: ComponentProps<"label">) {
  return <label className="block text-sm font-medium mb-1" {...props} />;
}
