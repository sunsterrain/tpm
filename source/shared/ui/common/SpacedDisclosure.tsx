import type { ComponentProps } from "react";

export function SpacedDisclosure(props: ComponentProps<"details">) {
  return <details className="group no-marker space-y-2" {...props} />;
}
