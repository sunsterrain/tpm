import { GrowingTextArea, type GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

export function PromptTextArea(props: Omit<GrowingTextAreaProps, "type"> & { type?: string }) {
  return (
    <GrowingTextArea
      scale="roomy"
      layout="animated"
      className="border border-gray-300 dark:border-gray-500 focus:border-blue-600 dark:focus:border-blue-600 rounded-md dark:bg-zinc-700 block focus:ring-blue-600 disabled:opacity-50"
      {...props}
    />
  );
}
