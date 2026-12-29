import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

export function CodeBlockButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md inline-flex items-center gap-1.5 text-xs px-2 py-2 relative ring-1 ring-inset focus:z-10",
        props.className,
      )}
    />
  );
}
