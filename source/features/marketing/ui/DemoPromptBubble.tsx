import type { ComponentProps } from "react";

export function DemoPromptBubble({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex leading-none font-medium px-2.5 py-1.5 bg-blue-600 text-white rounded-full text-xs ${className ?? ""}`}
      {...props}
    />
  );
}
