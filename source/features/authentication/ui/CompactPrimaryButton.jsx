import { Button } from "../../../shared/ui/Button.jsx";

export function CompactPrimaryButton(props) {
  return (
    <Button
      variant="primary"
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="2"
      focusRing
      transition="colors"
      scale="sm"
      padding="cozy"
      disabledCursor
      {...props}
    />
  );
}
