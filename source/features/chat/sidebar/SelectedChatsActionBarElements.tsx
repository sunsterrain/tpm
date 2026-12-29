import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function SelectionActionLabel({
  alwaysDark,
  ...props
}: Omit<TextProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Text
      scale="sm"
      weight="medium"
      leading="tight"
      className={
        alwaysDark
          ? "group-disabled:text-neutral-500 text-slate-400 "
          : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 "
      }
      {...props}
    />
  );
}
