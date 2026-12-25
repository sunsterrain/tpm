import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function AttachmentItemFrame(props) {
  return (
    <Stack
      tone="strong"
      fill="glass"
      layout="row"
      align="center"
      gap="3"
      position="relative"
      padding="2"
      rounded="xl"
      bordered
      line="slateLight"
      transition="colors"
      maxWidth="full"
      isolate
      {...props}
    />
  );
}

export function AttachmentViewButton(props) {
  return (
    <Button
      rounded="xl"
      position="absolute"
      outlineOffset
      ring
      layer="10"
      edges="all"
      outlineColor="blueBright"
      outlineWidth="2"
      {...props}
    />
  );
}

export function AttachmentFileTile(props) {
  return (
    <Stack
      tone="soft"
      fill="slate"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="lg"
      overflow="hidden"
      h="11"
      w="11"
      {...props}
    />
  );
}

export function AttachmentNameInput(props) {
  return (
    <Field
      rounded="sm"
      fullWidth
      text="sm"
      fill="clear"
      minZero
      lineColor="slate"
      bordered
      className="px-1 py-0.5 outline-none focus:border-blue-500 dark:border-slate-600"
      {...props}
    />
  );
}

export function AttachmentRenameButton(props) {
  return (
    <Button
      hoverFill="glassSoft"
      rounded="sm"
      padding="icon"
      noShrink
      position="relative"
      layer="20"
      className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
      {...props}
    />
  );
}

export function AttachmentDownloadButton(props) {
  return (
    <Button
      tone="soft"
      hoverTone="body"
      transition="colors"
      noShrink
      ms="1"
      {...props}
    />
  );
}

export function AttachmentPasteAsText(props) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      scale="xs"
      wrap="nowrap"
      noShrink
      position="relative"
      className="z-20"
      {...props}
    />
  );
}

export function CharactersCard(props) {
  return (
    <Box tone="soft" textSize="xs" mt="0.5" truncate leading="5" {...props} />
  );
}

export function AttachmentWarningMark(props) {
  return (
    <Text
      position="relative"
      layer="20"
      noShrink
      extraClassName="text-amber-500"
      {...props}
    />
  );
}
