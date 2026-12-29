import type { ComponentProps } from "react";

export function ErrorCodeBlock({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={`text-xs block my-2 px-2 max-w-full overflow-auto ${className ?? ""}`}
      {...props}
    />
  );
}
