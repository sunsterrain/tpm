import type { ComponentProps } from "react";

export function NestedNote(props: ComponentProps<"div">) {
  return <div className="!mt-2 ps-1 ms-12" {...props} />;
}
