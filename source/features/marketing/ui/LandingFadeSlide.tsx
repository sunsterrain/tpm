import type { ComponentProps } from "react";

export function LandingFadeSlide({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`absolute rounded-2xl mx-auto overflow-hidden bg-slate-200 inset-0 transition-opacity duration-300 aspect-[1420/1080] ${className ?? ""}`}
      {...props}
    />
  );
}
