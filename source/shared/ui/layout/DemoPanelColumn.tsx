import type { ComponentProps } from "react";

export function DemoPanelColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col w-full h-full p-6 gap-3 justify-center ${className ?? ""}`}
      {...props}
    />
  );
}
