import type { ComponentProps } from "react";

export function ContainedImage(props: ComponentProps<"img">) {
  return <img className="h-full w-full object-contain" {...props} />;
}
