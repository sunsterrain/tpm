import { Button } from "../ui/Button.jsx";

export function DialogFooterButton(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="space1"
      focusRing
      transition="colors"
      scale="sm"
      padding="md"
      wrap="nowrap"
      border
      disabledCursor
      tone="grayInk"
      line="transparent"
      focusRingColor="blue"
      disabledFill="gray"
      {...props}
    />
  );
}
