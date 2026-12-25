import { Column } from "../components/ui/Column.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function SortAZColumn(props) {
  return (
    <Column fullWidth fullHeight className="max-h-full" gap="4" {...props} />
  );
}

export function SortAZSection(props) {
  return (
    <Stack layout="row" align="stretch" justify="end" gap="2" {...props} />
  );
}

export function ModelsListBulkDeleteMenuItem(props) {
  return (
    <IconButton
      rounded="lg"
      layout="row"
      gap="2"
      transition="colors"
      tone="red"
      fadedWhenDisabled
      {...props}
    />
  );
}

export function ShowingText(props) {
  return (
    <Paragraph
      tone="body"
      scale="xs"
      antialiased
      className="-mb-1"
      {...props}
    />
  );
}

export function ModelListItemDetails(props) {
  return <Stack overflow="yAuto" minHeightZero scrollbar growWide {...props} />;
}

export function ModelsListModelItem(props) {
  return (
    <Row
      gap="4"
      position="relative"
      rounded="xl"
      px="2"
      py="1"
      transition="all"
      {...props}
    />
  );
}

export function ModelsListModelSelect(props) {
  return (
    <Stack
      antialiased
      py="2"
      className="-my-1"
      position="relative"
      extraClassName="z-10"
      minZero
      fullWidth
      {...props}
    />
  );
}

export function ModelListTitle(props) {
  return (
    <Text
      minZero
      breakWords
      lineClamp="2"
      scale="sm"
      weight="semibold"
      tone="strong"
      extraClassName="transition-colors"
      {...props}
    />
  );
}

export function NewModelTag(props) {
  return (
    <Text
      noShrink
      leading="5"
      scale="xs"
      weight="semibold"
      extraClassName="text-green-500"
      {...props}
    />
  );
}

export function ModelEnabledMark(props) {
  return (
    <InlineRow
      mt="0.5"
      noShrink
      padding="0.5"
      tone="white"
      fill="greenStrong"
      className="dark:bg-green-500"
      rounded="full"
      extraClassName="justify-center"
      {...props}
    />
  );
}
