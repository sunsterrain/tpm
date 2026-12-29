import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

export function RemoveTextButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm focus:outline-none",
        props.className,
      )}
    />
  );
}
