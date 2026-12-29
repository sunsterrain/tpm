import type { ComponentProps, ReactNode } from "react";

export function RequiredLabel({
  children,
  ...props
}: Omit<ComponentProps<"label">, "children"> & { children: ReactNode }) {
  return (
    <label {...props}>
      {children} <span className="text-red-500">*</span>
    </label>
  );
}
