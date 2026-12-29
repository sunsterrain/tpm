import type { ComponentProps } from "react";

export function RedStrong(props: ComponentProps<"b">) {
  return <b className="text-red-500" {...props} />;
}
