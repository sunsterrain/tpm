import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SaveAiCharacterChangesButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      data-element-id="save-ai-character-changes-button"
      variant="primaryFlat"
      className={joinClassNames(
        "rounded-md font-medium inline-flex items-center gap-1 transition-colors text-sm px-4 py-2 whitespace-nowrap border disabled:cursor-default border-transparent shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:bg-gray-400 dark:focus-visible:ring-offset-black",
        className,
      )}
      {...props}
    />
  );
}
