import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../../shared/ui/Box.jsx";
import { Button } from "../../../../shared/ui/Button.jsx";
import { Column } from "../../../../shared/ui/Column.jsx";
import { PinFilledIcon } from "../../../../shared/icons/PinFilledIcon.jsx";
import { Row } from "../../../../shared/ui/Row.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { SummaryLine } from "../../../../shared/ui/SummaryLine.jsx";

export function ResponseBlockCard({ selectMode, selected, isPinned, highlightOnHover, ...props }) {
  return (
    <Box
      position="relative"
      mx="auto"
      py="2"
      group
      transition="all"
      pe="2"
      className={joinClassNames(
        "response-block scroll-mt-32",
        selectMode && selected
          ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          : "",
        isPinned
          ? "bg-yellow-50 hover:bg-yellow-50 dark:bg-opacity-10 dark:bg-yellow-300 is-pinned my-6"
          : highlightOnHover
            ? "hover:bg-[rgba(0,0,0,0.02)] dark:hover:bg-white/5"
            : "",
      )}
      {...props}
    />
  );
}

export function ResponseSelectPanel(props) {
  return <Box position="absolute" layer="10" edge="top2" className="start-2" {...props} />;
}

export function PushPinSymbolPinFilledIcon(props) {
  return (
    <PinFilledIcon
      className="w-5 h-5 me-2 text-yellow-500 absolute end-1 -top-2.5 rotate-45"
      {...props}
    />
  );
}

export function DocumentAttachedRow(props) {
  return <Row textSize="sm" tone="captionGray" align="start" justify="start" gap="2" {...props} />;
}

export function AttachedFilesTile(props) {
  return (
    <Stack
      fill="gray"
      box="9"
      layout="row"
      align="center"
      justify="center"
      rounded="md"
      shrinkNone
      {...props}
    />
  );
}

export function PreserveContentNote(props) {
  return <Stack my="2" tone="body" textSize="xs" weight="normal" {...props} />;
}

export function ForkChatButton(props) {
  return (
    <Button
      variant="ink"
      layout="inlineCenter"
      slateOutline
      rounded="lg"
      weight="semibold"
      transition="all"
      scale="sm"
      align="center"
      outlineOffset
      group
      ps="2.5"
      h="9"
      leading="5"
      className="pe-3.5 fork-chat-button space-x-1.5"
      {...props}
    />
  );
}

export function ResultSummary(props) {
  return (
    <SummaryLine
      tone="captionGray"
      scale="sm"
      weight="semibold"
      cursor="pointer"
      underlineOnHover
      {...props}
    />
  );
}

export function MessageOneLinePreview(props) {
  return <Stack truncate italic textSize="xs" fullWidth weight="normal" {...props} />;
}

export function ResponseActionsColumn(props) {
  return (
    <Column align="start" justify="center" gap="4" className="empty:min-h-0 min-h-8" {...props} />
  );
}

export function PluginUsageRow(props) {
  return <Row align="start" justify="start" gap="2" fullWidth {...props} />;
}

export function PluginResultTile(props) {
  return (
    <Stack
      fill="gray"
      box="9"
      layout="row"
      align="center"
      justify="center"
      rounded="md"
      overflow="hidden"
      group
      tone="captionGray"
      transition="all"
      fixedSize
      className="active:bg-gray-200"
      {...props}
    />
  );
}

export function PluginUsageText(props) {
  return <Stack textSize="xs" tone="body" truncate fullWidth {...props} />;
}

export function ResponseFooterRow(props) {
  return (
    <Row
      justify="start"
      gap="1"
      textSize="sm"
      mt="2"
      tone="captionGray"
      className="-ms-10 sm:ms-0"
      {...props}
    />
  );
}
