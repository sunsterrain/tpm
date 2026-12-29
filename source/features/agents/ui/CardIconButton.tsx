import { tooltip } from "../../../shared/ui/tooltip.ts";
import type { ComponentProps, ReactNode } from "react";

type CardIconButtonProps = Omit<ComponentProps<"button">, "label" | "children"> & {
  label: string;
  children: ReactNode;
};

/** Square icon button on an agent card; `label` is both its tooltip and its accessible name. */
export function CardIconButton({ label, children, ...rest }: CardIconButtonProps) {
  return (
    <button
      type="button"
      {...tooltip(label)}
      aria-label={label}
      className="justify-center items-center inline-flex aspect-square p-2 rounded-lg transition-colors focus-visible:outline-blue-600 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25"
      {...rest}
    >
      {children}
    </button>
  );
}
