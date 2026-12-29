import type { ComponentProps } from "react";

export function ContainedCardImage(props: ComponentProps<"img">) {
  return <img className="w-full object-contain @[380px]:order-2" {...props} />;
}
