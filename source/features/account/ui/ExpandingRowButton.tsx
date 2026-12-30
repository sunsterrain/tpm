import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ExpandingRowButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="ghost"
      className={joinClassNames(
        "flex items-center justify-between gap-2 transition-all px-2 py-2 -mx-2 hover:rounded-lg",
        className,
      )}
      {...props}
    />
  );
}
