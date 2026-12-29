import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { ThemedButtonProps } from "../../../shared/ui/ThemedButton.tsx";

export function ContinueChatButton(props: Omit<ThemedButtonProps, "size"> & { size?: string }) {
  return (
    <ThemedButton
      className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
      {...props}
    />
  );
}
