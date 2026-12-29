import type { ComponentProps } from "react";

export function MemoryExplanationCard(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-2xl bg-slate-50 p-4 text-base dark:bg-white/5 @[600px]:p-5"
      {...props}
    />
  );
}
