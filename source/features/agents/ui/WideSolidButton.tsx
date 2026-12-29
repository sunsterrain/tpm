import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function WideSolidButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      {...props}
      className={joinClassNames(
        "rounded-xl font-semibold inline-flex items-center justify-center gap-2 transition-colors text-sm px-4 text-center whitespace-nowrap focus-visible:outline-offset-2 h-10 py-2.5 sm:text-base leading-normal rounded-e-none",
        props.className,
      )}
    />
  );
}
