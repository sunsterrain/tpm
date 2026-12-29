import type { ComponentProps } from "react";

export function DisclosureGroup(props: ComponentProps<"details">) {
  return <details className="group no-marker" {...props} />;
}
