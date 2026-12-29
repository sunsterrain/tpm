import { ArrowUpToLineIcon } from "../../shared/icons/ArrowUpToLineIcon.tsx";
import type { ComponentProps } from "react";

export function ModelDetailsBackIcon(props: ComponentProps<typeof ArrowUpToLineIcon>) {
  return (
    <ArrowUpToLineIcon
      className="rotate-180 w-3.5 h-3.5 text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
