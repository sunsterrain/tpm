import { Button } from "../../../shared/ui/Button.jsx";

export function RecordingActionButton(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="base"
      padding="md"
      border
      tone="white"
      line="transparent"
      shadow="sm"
      hoverFill="grayDeep"
      focusRingColor="gray"
      disabledFill="gray"
      className="bg-gray-600"
      {...props}
    />
  );
}
