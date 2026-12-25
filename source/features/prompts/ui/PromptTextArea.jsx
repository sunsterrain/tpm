import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.jsx";

export function PromptTextArea(props) {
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
