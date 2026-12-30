import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CanvasRewriteOptionButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "rounded font-normal flex items-center justify-between gap-2 w-full text-sm px-2 text-start cursor-pointer whitespace-nowrap data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700 py-1.5",
        className,
      )}
      {...props}
    />
  );
}
