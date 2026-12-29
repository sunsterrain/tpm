import type { ComponentProps } from "react";

export function IndentedColumn(props: ComponentProps<"div">) {
  return <div className="ps-12 ms-1 space-y-1" {...props} />;
}
