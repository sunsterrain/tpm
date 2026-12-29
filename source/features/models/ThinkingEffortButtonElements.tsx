import { Button } from "../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ToggleThinkingButton(props: MenuTriggerProps) {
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

export function ReasoningEffortText(props: TextProps) {
  return <Text weight="semibold" tone="soft" scale="xs" caps {...props} />;
}

export function ModelSettingsThinkingEffortMenuItem(props: ButtonProps) {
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
