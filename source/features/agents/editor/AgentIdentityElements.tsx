import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function AiCharactersTitle(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      rounded="md"
      layout="animated"
      line="gray"
      focusLine="blueRing"
      fill="zincDark"
      focusLineDark="blue"
      {...props}
    />
  );
}

export function RotateAvatarCard(props: StackProps) {
  return <Box noShrink position="relative" w="20" className="group/avatar h-20" {...props} />;
}

export function IconUploadOverlay(props: TextProps) {
  return (
    <Text
      layout="row"
      edges="topStart"
      position="absolute"
      fullWidth
      justify="center"
      fullHeight
      className="bg-white/60"
      {...props}
    />
  );
}

export function AgentsEditorAvatarButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      layout="rowCenter"
      mutedWhenDisabled
      edges="bottomEnd"
      rounded="full"
      transition="colors"
      padding="iconLg"
      position="absolute"
      tone="slateStrong"
      fill="slatePlain"
      className="disabled:hover:bg-gray-200 -me-1 -mb-1.5 hover:bg-slate-300"
      {...props}
    />
  );
}

export function AgentsEditorAvatarMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      rounded="xl"
      padding="2"
      anchorGap="4"
      layer="50"
      flushSides
      {...props}
    />
  );
}

export function AgentsEditorAvatarRotateMenuItem(props: ButtonProps) {
  return (
    <Button
      layout="row"
      hoverFill="glass"
      focusRow="glass"
      rounded="tenPx"
      weight="normal"
      gap="2"
      fullWidth
      transition="colors"
      scale="base"
      padding="chip"
      cursor="pointer"
      py="2.5"
      scaleSm="sm"
      className="active:bg-slate-900/[15%] dark:active:bg-white/25"
      {...props}
    />
  );
}

export function AiCharactersPictureurlInput(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      layout="animated"
      focusLine="blue"
      line="gray"
      dimmedWhenDisabled="dark"
      greyWhenDisabled
      rounded="md"
      fill="zincDark"
      className="focus:ring-1"
      {...props}
    />
  );
}

export function AiCharactersSystemInstructionTextArea(props: FieldProps) {
  return (
    <TextAreaField
      scale="roomy"
      rounded="md"
      layout="animated"
      line="gray"
      focusLine="blueRing"
      fill="zincDark"
      block
      focusLineDark="blue"
      {...props}
    />
  );
}

export function CharactersSection(props: StackProps) {
  return <Stack textSize="xs" tone="captionGray" mt="1" textAlign="end" {...props} />;
}
