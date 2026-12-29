import type { ComponentProps } from "react";

export function LargeAvatarTile(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-slate-100 dark:bg-white/10 flex items-center justify-center shrink-0 rounded-xl overflow-hidden w-[72px] h-[72px] text-slate-400"
      {...props}
    />
  );
}
