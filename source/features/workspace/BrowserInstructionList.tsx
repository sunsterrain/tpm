import type { ComponentProps } from "react";

export function BrowserInstructionList(props: ComponentProps<"ol">) {
  return (
    <ol
      className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-200 list-decimal list-inside"
      {...props}
    />
  );
}
