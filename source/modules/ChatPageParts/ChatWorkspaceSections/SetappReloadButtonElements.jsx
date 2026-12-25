import { Button } from "../../components/ui/Button.jsx";

export function SetappContinueWithoutModelsButton(props) {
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
      line="transparent"
      fill="grayFaint"
      shadow="sm"
      focusRingColor="blue"
      disabledTone="gray"
      className="text-gray-800 hover:bg-gray-100 disabled:bg-gray-300"
      {...props}
    />
  );
}
