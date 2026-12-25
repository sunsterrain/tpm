import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.jsx";

export function AgentTextArea(props) {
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
