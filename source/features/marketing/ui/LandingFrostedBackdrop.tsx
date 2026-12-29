import type { ComponentProps } from "react";

export function LandingFrostedBackdrop(props: ComponentProps<"div">) {
  return (
    <div
      className="w-full absolute h-full bg-white/20 inset-0 -z-0 aspect-[1420/1080]"
      {...props}
    />
  );
}
