import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function EmptySidebarMessage({
  alwaysDark,
  ...props
}: Omit<StackProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Column
      align="center"
      justify="center"
      space="1"
      padding="4"
      rounded="lg"
      textAlign="center"
      mx="2"
      my="2"
      dashed
      sideLine="thick"
      className={
        alwaysDark
          ? "border-slate-900/20 text-white/70"
          : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70"
      }
      {...props}
    />
  );
}
