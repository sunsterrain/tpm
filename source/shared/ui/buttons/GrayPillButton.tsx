import { Button, type ButtonProps } from "../Button.tsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function GrayPillButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "px-2.5 py-1 text-gray-600 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-black dark:hover:text-white rounded-full font-medium transition-all text-xs whitespace-nowrap focus-visible:outline-offset-2 disabled:cursor-not-allowed ms-auto focus-visible:outline-blue-500 disabled:text-gray-200 disabled:select-none",
        className,
      )}
      {...props}
    />
  );
}
