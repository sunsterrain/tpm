import { Text } from "../../../shared/ui/Text.tsx";
import type { ComponentProps, ReactNode } from "react";

export function RequiredLabel({
  children,
  ...props
}: Omit<ComponentProps<"label">, "children"> & { children: ReactNode }) {
  return (
    <label {...props}>
      {children} <Text tone="error">*</Text>
    </label>
  );
}
