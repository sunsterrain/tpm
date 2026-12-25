import { Button } from "../ui/Button.jsx";

export function SmallPrimaryButton(props) {
  return (
    <Button
      variant="primary"
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="2"
      focusRing
      scale="sm"
      {...props}
    />
  );
}
