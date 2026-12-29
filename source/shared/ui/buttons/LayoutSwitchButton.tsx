import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

const SELECTED_CLASS =
  "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300";

/** One side of a grid/list switch, filled while `selected`. */
export function LayoutSwitchButton({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected?: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames("h-full", selected ? SELECTED_CLASS : "", props.className)}
    />
  );
}
