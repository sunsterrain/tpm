import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";

export function AiCharactersTitle(props) {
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

export function RotateAvatarCard(props) {
  return (
    <Box
      noShrink
      position="relative"
      w="20"
      className="group/avatar h-20"
      {...props}
    />
  );
}

export function IconUploadOverlay(props) {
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

export function AgentsEditorAvatarButton(props) {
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

export function AgentsEditorAvatarMenu(props) {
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

export function AgentsEditorAvatarRotateMenuItem(props) {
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

export function AiCharactersPictureurlInput(props) {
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

export function AiCharactersSystemInstructionTextArea(props) {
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

export function CharactersSection(props) {
  return (
    <Stack textSize="xs" tone="captionGray" mt="1" textAlign="end" {...props} />
  );
}
