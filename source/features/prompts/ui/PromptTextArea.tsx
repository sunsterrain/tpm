import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.tsx";
import type { GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";

export function PromptTextArea(props: Omit<GrowingTextAreaProps, "type"> & { type?: string }) {
  return (
    <GrowingTextArea
      scale="roomy"
      layout="animated"
      line="gray"
      focusLineDark="blueStrong"
      rounded="md"
      fill="zincDark"
      block
      focusRing="blueStrong"
      disabledOpacity="50"
      {...props}
    />
  );
}
