import type { ComponentProps } from "react";

export function DemoIconTile(props: ComponentProps<"span">) {
  return <span className="h-5 w-5 block bg-slate-900/10 p-0.5 rounded-md" {...props} />;
}
