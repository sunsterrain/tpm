import { Button } from "../../../shared/ui/Button.jsx";

export function PreviewSectionButton(props) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      layout="row"
      gap="1.5"
      scale="base"
      padding="slim"
      align="start"
      tone="strong"
      {...props}
    />
  );
}
