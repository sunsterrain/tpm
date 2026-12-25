import { Button } from "../../components/ui/Button.jsx";

export function AgentsEditorAutoFillButton(props) {
  return (
    <Button
      variant="primaryFlat"
      weight="medium"
      layout="row"
      gap="1"
      scale="xs"
      padding="mini"
      wrap="nowrap"
      position="relative"
      {...props}
    />
  );
}
