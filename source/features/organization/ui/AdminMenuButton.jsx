import { Button } from "../../../shared/ui/Button.jsx";

export function AdminMenuButton(props) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="row"
      fullWidth
      scale="sm"
      cursor="default"
      wrap="nowrap"
      noShrink
      {...props}
    />
  );
}
