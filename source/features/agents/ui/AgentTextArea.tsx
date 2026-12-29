import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.tsx";
import type { GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

export function AgentTextArea(props: GrowingTextAreaProps) {
  return (
    <GrowingTextArea
      scale="roomy"
      layout="animated"
      line="gray"
      focusLine="blueRing"
      rounded="md"
      fill="zincDark"
      block
      focusLineDark="blue"
      {...props}
    />
  );
}
