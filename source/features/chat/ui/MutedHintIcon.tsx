import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";
import type { ComponentProps } from "react";

export function MutedHintIcon(props: ComponentProps<typeof AlertCircleIcon>) {
  return (
    <AlertCircleIcon
      className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}
