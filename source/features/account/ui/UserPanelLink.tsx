import type { ComponentProps } from "react";

export function UserPanelLink(props: ComponentProps<"a">) {
  return (
    <a
      className="flex items-center justify-start text-white/80 gap-2 rounded-md px-4 py-2 w-full bg-white/10 transition-colors text-start cursor-default hover:bg-white/20"
      {...props}
    />
  );
}
