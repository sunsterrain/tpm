import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Column } from "../../shared/ui/Column.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function SortAZColumn(props) {
  return <Column fullWidth fullHeight className="max-h-full" gap="4" {...props} />;
}

export function SortAZSection(props) {
  return <Stack layout="row" align="stretch" justify="end" gap="2" {...props} />;
}

export function ModelsListBulkDeleteMenuItem({ focus, isConfirmingDelete, ...props }) {
  return (
    <IconButton
      rounded="lg"
      layout="row"
      gap="2"
      transition="colors"
      tone="red"
      fadedWhenDisabled
      className={joinClassNames(
        "hover:bg-red-600 active:bg-red-600/25",
        focus ? "bg-red-600 text-white" : "text-red-500",
        isConfirmingDelete && "!bg-red-500 text-white",
      )}
      {...props}
    />
  );
}

export function ShowingText(props) {
  return <Paragraph tone="body" scale="xs" antialiased className="-mb-1" {...props} />;
}

export function ModelListItemDetails(props) {
  return <Stack overflow="yAuto" minHeightZero scrollbar growWide {...props} />;
}

const MODEL_ROW_STATES = {
  selected: { fill: "slateGlassStrong" },
  selectable: { tone: "grayStrong", className: "hover:bg-gray-100 dark:hover:bg-zinc-900" },
  draggable: { bordered: true, line: "slate", shadow: "sm", cursor: "grab" },
  idle: { highlight: "glass" },
};

export function ModelsListModelItem({ state = "idle", ...props }) {
  return (
    <Row
      gap="4"
      position="relative"
      rounded="xl"
      px="2"
      py="1"
      transition="all"
      {...MODEL_ROW_STATES[state]}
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
