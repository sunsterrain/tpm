import { Button } from "../../../shared/ui/Button.jsx";

export function ConversationMenuButton(props) {
  return (
    <Button
      menuFocus
      rounded="md"
      layout="row"
      fullWidth
      scale="sm"
      padding="slim"
      cursor="default"
      wrap="nowrap"
      noShrink
      tone="strong"
      group
      spaceX="2"
      {...props}
    />
  );
}
