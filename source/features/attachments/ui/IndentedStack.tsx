import type { ComponentProps } from "react";

export function IndentedStack(props: ComponentProps<"div">) {
  return <div className="ms-9 space-y-2" {...props} />;
}
