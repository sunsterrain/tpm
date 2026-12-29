import { Anchor } from "../../shared/ui/Anchor.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ExtensionSettingsFrame(props: TextProps) {
  return (
    <Anchor tone="accentLight" scale="xs" weight="semibold" ms="1" underlineOnHover {...props} />
  );
}

export function EnterExtensionUrlRow(props: ComponentProps<typeof Row>) {
  return <Row align="stretch" justify="center" gap="2" my="2" {...props} />;
}

export function SettingsExtensionsItem(props: StackProps) {
  return (
    <CenteredRow mt="1" fullWidth padding="2" fill="grayZinc" rounded="md" gap="2" {...props} />
  );
}
