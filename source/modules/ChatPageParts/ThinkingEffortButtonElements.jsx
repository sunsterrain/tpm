import { Button } from "../components/ui/Button.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { Text } from "../components/ui/Text.jsx";

export function ToggleThinkingButton(props) {
  return (
    <MenuTrigger
      variant="menu"
      layout="inlineCenter"
      mutedWhenDisabled
      box="9"
      rounded="lg"
      gap="1.5"
      position="relative"
      outlineColor="blue"
      {...props}
    />
  );
}

export function ReasoningEffortText(props) {
  return <Text weight="semibold" tone="soft" scale="xs" caps {...props} />;
}

export function ModelSettingsThinkingEffortMenuItem(props) {
  return (
    <Button
      menuFocus
      rounded="md"
      layout="row"
      gap="2"
      fullWidth
      scale="sm"
      padding="slim"
      cursor="default"
      tone="strong"
      group
      {...props}
    />
  );
}
