import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function CompactPrimaryButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      {...props}
      className={joinClassNames(
        "rounded-md font-medium flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-sm px-3 py-2 disabled:cursor-default",
        props.className,
      )}
    />
  );
}
