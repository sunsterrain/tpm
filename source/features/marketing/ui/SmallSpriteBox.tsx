import type { ComponentProps } from "react";

export function SmallSpriteBox(props: ComponentProps<"div">) {
  return <div className="w-[20px] aspect-square rounded-md overflow-hidden" {...props} />;
}
