import type { ComponentProps } from "react";

export function CapitalizedText(props: ComponentProps<"span">) {
  return <span className="capitalize" {...props} />;
}
