import { Button } from "../components/ui/Button.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";

export function RewriteButton(props) {
  return (
    <Button
      weight="medium"
      layout="row"
      gap="1.5"
      scale="xs"
      padding="chip"
      wrap="nowrap"
      position="relative"
      focusOutline="blueStrong"
      {...props}
    />
  );
}

export function RewriteOptionsMenuButton(props) {
  return (
    <MenuTrigger
      layout="rowCenter"
      focusOutline="blueStrong"
      position="relative"
      sideLine="start"
      {...props}
    />
  );
}
