import type { ComponentProps } from "react";

export function SpacedRule(props: ComponentProps<"hr">) {
  return <hr className="my-4" {...props} />;
}
