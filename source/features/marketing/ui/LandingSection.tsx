import type { ComponentProps } from "react";

export function LandingSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`px-4 sm:px-6 lg:px-8 mx-auto space-y-10 ${className ?? ""}`} {...props} />
  );
}
