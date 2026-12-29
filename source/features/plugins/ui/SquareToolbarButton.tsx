import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function SquareToolbarButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      {...props}
      className={joinClassNames(
        "rounded-xl flex items-center justify-center transition-colors aspect-square shrink-0 h-10",
        props.className,
      )}
    />
  );
}
