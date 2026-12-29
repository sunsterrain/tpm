import type { ComponentProps } from "react";

export function LandingScreenshotFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`z-10 relative aspect-[1420/1080] w-full p-2 ${className ?? ""}`} {...props} />
  );
}
