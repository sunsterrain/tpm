import type { ComponentProps } from "react";

export function BackBox(props: ComponentProps<"div">) {
  return <div className="w-full sm:h-full sm:flex sm:flex-col sm:min-h-0" {...props} />;
}
