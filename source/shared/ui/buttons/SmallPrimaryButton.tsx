import { joinClassNames } from "../../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../Button.tsx";

export function SmallPrimaryButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      {...props}
      className={joinClassNames(
        "rounded-md font-medium flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm",
        props.className,
      )}
    />
  );
}
