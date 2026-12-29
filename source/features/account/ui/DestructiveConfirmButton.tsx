import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function DestructiveConfirmButton(props: ButtonProps) {
  return (
    <Button
      variant="red"
      {...props}
      className={joinClassNames(
        "rounded-lg font-medium inline-flex items-center justify-center transition-colors text-sm px-3 py-2 text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200",
        props.className,
      )}
    />
  );
}
