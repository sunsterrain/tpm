import type { ComponentProps } from "react";

export function CoverAvatarImage(props: ComponentProps<"img">) {
  return <img className="w-full h-full object-cover error-fallback-gray" {...props} />;
}
