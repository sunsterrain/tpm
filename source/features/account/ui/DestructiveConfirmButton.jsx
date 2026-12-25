import { Button } from "../../../shared/ui/Button.jsx";

export function DestructiveConfirmButton(props) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="inlineCenter"
      transition="colors"
      scale="sm"
      padding="cozy"
      align="center"
      wrap="nowrap"
      position="relative"
      overflowHidden
      outlineOffset
      variant="red"
      greyWhenDisabled="light"
      {...props}
    />
  );
}
