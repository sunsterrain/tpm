import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function FloatingArrowButton(props: ButtonProps) {
  return (
    <Button
      variant="floating"
      {...props}
      className={joinClassNames(
        "flex items-center justify-center h-10 w-10 rounded-full transition-all z-10 pointer-events-auto",
        props.className,
      )}
    />
  );
}
