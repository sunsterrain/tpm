import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PrimaryPillButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="primary"
      className={joinClassNames(
        "rounded-full font-semibold inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2",
        className,
      )}
      {...props}
    />
  );
}
