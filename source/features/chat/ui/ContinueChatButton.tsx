import { ThemedButton, type ThemedButtonProps } from "../../../shared/ui/ThemedButton.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ContinueChatButton({
  className,
  ...props
}: Omit<ThemedButtonProps, "size"> & { size?: string }) {
  return (
    <ThemedButton
      className={joinClassNames(
        "inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2",
        className,
      )}
      {...props}
    />
  );
}
