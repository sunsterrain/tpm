import { Button } from "../../../shared/ui/Button.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { StarFilledIcon } from "../../../shared/icons/StarFilledIcon.jsx";

export function SelectedSelectedCustomChatItem(props) {
  return (
    <Row
      justify="start"
      fullWidth
      minZero
      padding="2"
      textSize="sm"
      gapX="2"
      group
      cursor="default"
      {...props}
    />
  );
}

export function NewChatColumn(props) {
  return <Column gapY="1" textAlign="start" fullWidth minZero {...props} />;
}

export function NewChatSection(props) {
  return (
    <Stack
      fullWidth
      textSize="sm"
      truncate
      className="[unicode-bidi:plaintext]"
      {...props}
    />
  );
}

export function ChatItemFavoriteButton(props) {
  return (
    <IconButton
      rounded="md"
      layout="rowCenter"
      padding="icon"
      box="square"
      cursor="default"
      hoverFill="white"
      className="flex-shrink-0"
      {...props}
    />
  );
}

export function StarredChatIcon(props) {
  return (
    <StarFilledIcon
      className="text-amber-400 w-5 h-5 md:w-4 md:h-4"
      {...props}
    />
  );
}

export function ChatItemTitleArea(props) {
  return <Stack grow fullWidth minZero className="h-5" {...props} />;
}

export function ChatItemTagsList(props) {
  return (
    <Row
      textSize="xs"
      tone="grayFaint"
      weight="normal"
      spaceX="1"
      overflow="xAuto"
      {...props}
    />
  );
}

export function ChatItemTagButton(props) {
  return (
    <Button
      rounded="sm"
      scale="xs"
      cursor="default"
      wrap="nowrap"
      tone="white"
      px="1"
      className="py-[2px] hover:opacity-70"
      {...props}
    />
  );
}

export function NoMessagesRow(props) {
  return (
    <SplitRow minZero textSize="xs" weight="normal" gapX="0.5" {...props} />
  );
}
