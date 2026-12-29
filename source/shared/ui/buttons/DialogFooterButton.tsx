import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

export function DialogFooterButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md font-medium inline-flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-sm px-4 py-2 whitespace-nowrap border disabled:cursor-default text-gray-800 dark:text-gray-200 border-transparent focus:ring-blue-500 disabled:bg-gray-400",
        props.className,
      )}
    />
  );
}
