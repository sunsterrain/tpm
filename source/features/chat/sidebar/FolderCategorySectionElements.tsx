import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

type FolderCategoryHeaderProps = Omit<ComponentProps<typeof Row>, "alwaysDark"> & {
  alwaysDark: boolean;
};

export function FolderCategoryHeader({ alwaysDark, ...props }: FolderCategoryHeaderProps) {
  return (
    <Row
      justify="between"
      rounded="lg"
      pe="0.5"
      className={
        alwaysDark
          ? "sm:hover:bg-white/10 sm:active:bg-white/15"
          : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15"
      }
      {...props}
    />
  );
}
