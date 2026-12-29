import type { ComponentProps } from "react";

export function FeatureTooltipText(props: ComponentProps<"span">) {
  return (
    <span
      className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
      {...props}
    />
  );
}
