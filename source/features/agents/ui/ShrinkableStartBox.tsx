import type { ComponentProps } from "react";

export function ShrinkableStartBox(props: ComponentProps<"div">) {
  return <div className="min-w-0 self-start" {...props} />;
}
