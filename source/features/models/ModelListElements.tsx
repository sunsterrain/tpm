import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Column } from "../../shared/ui/Column.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function SortAZColumn(props: StackProps) {
  return <Column fullWidth fullHeight className="max-h-full" gap="4" {...props} />;
}

export function SortAZSection(props: StackProps) {
  return <Stack layout="row" align="stretch" justify="end" gap="2" {...props} />;
}

type ModelsListBulkDeleteMenuItemProps = Omit<
  ComponentProps<typeof IconButton>,
  "focus" | "isConfirmingDelete"
> & {
  focus: boolean;
  isConfirmingDelete: boolean;
};

export function ModelsListBulkDeleteMenuItem({
  focus,
  isConfirmingDelete,
  ...props
}: ModelsListBulkDeleteMenuItemProps) {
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

export function ShowingText(props: TextProps) {
  return <Paragraph tone="body" scale="xs" antialiased className="-mb-1" {...props} />;
}

export function ModelListItemDetails(props: StackProps) {
  return <Stack overflow="yAuto" minHeightZero scrollbar growWide {...props} />;
}

const MODEL_ROW_STATES: Record<string, any> = {
  selected: { fill: "slateGlassStrong" },
  selectable: { tone: "grayStrong", className: "hover:bg-gray-100 dark:hover:bg-zinc-900" },
  draggable: { bordered: true, line: "slate", shadow: "sm", cursor: "grab" },
  idle: { highlight: "glass" },
};

type ModelsListModelItemProps = Omit<ComponentProps<typeof Row>, "state"> & {
  state?: "selected" | "draggable" | "idle" | "selectable";
};

export function ModelsListModelItem({ state = "idle", ...props }: ModelsListModelItemProps) {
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

export function ModelsListModelSelect(props: StackProps) {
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

export function ModelListTitle(props: TextProps) {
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

export function NewModelTag(props: TextProps) {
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

export function ModelEnabledMark(props: TextProps) {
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
