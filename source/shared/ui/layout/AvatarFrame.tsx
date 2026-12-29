import type { ComponentProps } from "react";

export function AvatarFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={`flex items-center justify-center rounded-lg ${className ?? ""}`} {...props} />
  );
}
