import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

type LayoutSwitcherOptionProps = Omit<ComponentProps<typeof IconButton>, "selected"> & {
  selected: boolean;
};

export function LayoutSwitcherOption({ selected, ...props }: LayoutSwitcherOptionProps) {
  return (
    <IconButton
      rounded="md"
      transition="colors"
      padding="icon"
      box="square"
      className={
        selected
          ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
          : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      }
      {...props}
    />
  );
}
