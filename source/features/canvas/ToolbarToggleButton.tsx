import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

export function ToolbarToggleButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 h-7 w-7 rounded-lg shrink-0 disabled:opacity-50 enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700",
        props.className,
      )}
    />
  );
}
