import { GrowingTextArea, type GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

export function AgentTextArea(props: GrowingTextAreaProps) {
  return (
    <GrowingTextArea
      scale="roomy"
      layout="animated"
      className="border border-gray-300 dark:border-gray-500 focus:ring-blue-500 focus:border-blue-500 rounded-md dark:bg-zinc-700 block dark:focus:border-blue-500"
      {...props}
    />
  );
}
