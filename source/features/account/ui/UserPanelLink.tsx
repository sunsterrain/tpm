import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function UserPanelLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={joinClassNames(
        "flex items-center justify-start text-white/80 gap-2 rounded-md px-4 py-2 w-full bg-white/10 transition-colors text-start cursor-default hover:bg-white/20",
        className,
      )}
      {...props}
    />
  );
}
