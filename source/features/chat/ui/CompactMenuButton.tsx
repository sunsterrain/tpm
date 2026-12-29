import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function CompactMenuButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md flex items-center w-full text-sm px-2 py-2 group",
        props.className,
      )}
    />
  );
}
