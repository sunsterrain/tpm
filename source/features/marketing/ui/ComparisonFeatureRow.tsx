import type { ComponentProps } from "react";

export function ComparisonFeatureRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`flex items-start gap-2.5 text-sm px-5 py-4 ${className ?? ""}`} {...props} />
  );
}
