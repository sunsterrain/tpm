import type { ComponentProps } from "react";

export function GradientDot(props: ComponentProps<"div">) {
  return (
    <div
      className="h-2 w-2 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]"
      {...props}
    />
  );
}
