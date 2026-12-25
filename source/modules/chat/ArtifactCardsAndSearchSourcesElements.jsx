import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function ArtifactCard(props) {
  return (
    <Button
      layout="row"
      tone="strong"
      fill="glass"
      rounded="xl"
      gap="3"
      transition="colors"
      padding="iconMd"
      align="start"
      border
      outlineOffset
      ring
      line="slateLight"
      maxWidth="full"
      outlineColor="blueBright"
      outlineWidth="2"
      className="w-72 hover:border-slate-300 hover:bg-slate-50 dark:border-white/15 dark:hover:border-white/25 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function ArtifactIconTile(props) {
  return (
    <Text
      tone="soft"
      layout="row"
      fill="slate"
      noShrink
      rounded="lg"
      overflowHidden
      h="11"
      w="11"
      justify="center"
      {...props}
    />
  );
}

export function PossibleWorkaroundsSection(props) {
  return (
    <Stack
      className="text-yellow-600"
      textSize="xs"
      my="4"
      textAlign="start"
      {...props}
    />
  );
}

export function ArtifactAreaError(props) {
  return (
    <Box
      padding="4"
      rounded="md"
      textSize="sm"
      weight="semibold"
      tone="error"
      line="danger"
      fill="danger"
      {...props}
    />
  );
}

export function SourcePopoverCard(props) {
  return (
    <Box
      line="zinc"
      fill="raised"
      padding="2"
      rounded="2xl"
      overflow="yAuto"
      bordered
      shadow="lg"
      maxWidth="sm"
      className="w-80 max-h-64"
      {...props}
    />
  );
}

export function ArtifactCardsHeading(props) {
  return (
    <Stack
      textSize="sm"
      tone="captionGray"
      weight="semibold"
      mb="2"
      {...props}
    />
  );
}

export function ArtifactCardsRow(props) {
  return (
    <Row
      align="start"
      justify="start"
      gap="2"
      fullWidth
      py="2"
      overflow="auto"
      maxWidth="full"
      className="no-scrollbar fade-right-edge ps-[2px]"
      {...props}
    />
  );
}

export function PluginsResponseCard(props) {
  return (
    <Anchor
      layout="rowStart"
      fill="whiteGray"
      weight="normal"
      gap="2"
      rounded="md"
      transition="all"
      noUnderline
      {...props}
    />
  );
}

export function PluginsResponseCardItem(props) {
  return (
    <Stack
      fill="whiteGray"
      layout="row"
      align="center"
      justify="start"
      gap="2"
      rounded="md"
      {...props}
    />
  );
}

export function ProviderToolCallToggle(props) {
  return (
    <IconButton
      layout="rowStart"
      gap="2"
      fullWidth
      align="start"
      className="hover:bg-gray-100 dark:hover:bg-gray-800"
      rounded="md"
      padding="icon"
      extraClassName="-ms-1"
      transition="colors"
      {...props}
    />
  );
}

export function ProviderToolCallCopyButton(props) {
  return (
    <Button
      fill="grayDeep"
      rounded="md"
      transition="colors"
      padding="iconLg"
      position="absolute"
      edge="top2"
      className="end-2 hover:bg-gray-300 dark:hover:bg-gray-500"
      {...props}
    />
  );
}

export function ToolCodeText(props) {
  return (
    <Preformatted
      fill="grayLight"
      wrapText="keepAndWrap"
      scale="xs"
      rounded="md"
      padding="3"
      pe="10"
      scroll="x"
      {...props}
    />
  );
}
