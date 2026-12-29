import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function RecordingActionButton(props: ButtonProps) {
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
