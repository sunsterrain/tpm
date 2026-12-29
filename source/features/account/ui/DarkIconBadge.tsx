import type { ComponentProps } from "react";

export function DarkIconBadge(props: ComponentProps<"span">) {
  return (
    <span className="bg-gradient-to-b bg-slate-900/50 text-white p-1.5 rounded-lg" {...props} />
  );
}
