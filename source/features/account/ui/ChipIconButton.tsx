import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ChipIconButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="chip"
      className={joinClassNames("rounded-full transition-all p-1", className)}
      {...props}
    />
  );
}
