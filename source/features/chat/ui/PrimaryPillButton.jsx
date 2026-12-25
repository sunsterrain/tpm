import { Button } from "../../../shared/ui/Button.jsx";

export function PrimaryPillButton(props) {
  return (
    <Button
      variant="primary"
      rounded="full"
      weight="semibold"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="base"
      padding="md"
      {...props}
    />
  );
}
