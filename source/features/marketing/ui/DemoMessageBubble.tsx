import type { ComponentProps } from "react";

export function DemoMessageBubble({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`p-3 w-full flex items-start gap-2 flex-1 flex-grow h-full bg-slate-900/5 rounded-xl ${className ?? ""}`}
      {...props}
    />
  );
}
