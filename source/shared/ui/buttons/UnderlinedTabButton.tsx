import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

const TAB_THEMES: Record<string, any> = {
  blue: {
    selected:
      "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500",
    idle: "border-transparent text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
  },
  slate: {
    selected:
      "border-slate-900 text-slate-900 disabled:border-neutral-400 dark:border-white dark:text-white",
    idle: "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
  },
};

type UnderlinedTabButtonProps = Omit<ButtonProps, "selected" | "theme"> & {
  selected: boolean;
  theme?: string;
};

/** Tab with a line under it that is coloured while `selected`. */
export function UnderlinedTabButton({
  selected,
  theme = "blue",
  ...props
}: UnderlinedTabButtonProps) {
  const colors = TAB_THEMES[theme] || TAB_THEMES.blue;
  return (
    <Button
      {...props}
      className={joinClassNames(
        "flex items-center justify-start gap-1 px-4 cursor-pointer disabled:cursor-default disabled:text-neutral-400",
        selected ? colors.selected : colors.idle,
        props.className,
      )}
    />
  );
}
