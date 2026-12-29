import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

export function ComposerToggleButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 h-9 w-9 rounded-lg gap-1.5 relative focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}
