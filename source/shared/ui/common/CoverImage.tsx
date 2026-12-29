import type { ComponentProps } from "react";

export function CoverImage(props: ComponentProps<"img">) {
  return <img className="w-full h-full object-cover" {...props} />;
}
