import type { ComponentProps } from "react";

export function DialogButtonRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col-reverse sm:flex-row sm:justify-end gap-2 ${className ?? ""}`}
      {...props}
    />
  );
}
