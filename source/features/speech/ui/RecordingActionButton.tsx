import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RecordingActionButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "rounded-md font-medium inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2 border text-white border-transparent shadow-sm hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-400 bg-gray-600",
        className,
      )}
      {...props}
    />
  );
}
