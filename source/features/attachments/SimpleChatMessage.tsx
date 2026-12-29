import { GrowingTextArea } from "../../shared/ui/GrowingTextArea.tsx";
import type { GrowingTextAreaProps } from "../../shared/ui/GrowingTextArea.tsx";

export function SimpleChatMessage(props: GrowingTextAreaProps) {
  return (
    <GrowingTextArea
      layout="filled"
      text="fine"
      fill="slate"
      tone="strong"
      rounded="xl"
      padding="x4"
      fullWidth
      fixedSize
      hint="slateLight"
      className="dark:placeholder:text-slate-400 grow max-h-[200px]"
      {...props}
    />
  );
}
