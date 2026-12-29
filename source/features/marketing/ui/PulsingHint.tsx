import type { ComponentProps } from "react";

export function PulsingHint(props: ComponentProps<"span">) {
  return <span className="animate-pulse font-normal text-slate-500" {...props} />;
}
