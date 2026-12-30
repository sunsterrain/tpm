import { GrowingTextArea, type GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PromptTextArea({
  className,
  ...props
}: Omit<GrowingTextAreaProps, "type"> & { type?: string }) {
  return (
    <GrowingTextArea
      scale="roomy"
      layout="animated"
      className={joinClassNames(
        "border border-gray-300 dark:border-gray-500 focus:border-blue-600 dark:focus:border-blue-600 rounded-md dark:bg-zinc-700 block focus:ring-blue-600 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
