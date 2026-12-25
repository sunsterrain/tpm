import { Button } from "../ui/Button.jsx";

export function RemoveTextButton(props) {
  return (
    <Button
      tone="danger"
      hoverTone="dangerSoft"
      scale="sm"
      focusOutline="none"
      {...props}
    />
  );
}
