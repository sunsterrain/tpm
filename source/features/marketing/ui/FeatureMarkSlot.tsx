import type { ComponentProps } from "react";

export function FeatureMarkSlot(props: ComponentProps<"span">) {
  return <span className="inline-flex shrink-0 justify-center items-center" {...props} />;
}
