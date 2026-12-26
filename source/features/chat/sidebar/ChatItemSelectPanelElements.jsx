import { Button } from "../../../shared/ui/Button.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { StarFilledIcon } from "../../../shared/icons/StarFilledIcon.jsx";

export function ChatItemFrame({ alwaysDark, selected, ...props }) {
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
      className={
        alwaysDark
          ? selected
            ? "bg-white/20 text-white"
            : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
          : selected
            ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
            : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20"
      }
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

export function NoMessagesRow({ alwaysDark, ...props }) {
  return (
    <SplitRow
      minZero
      textSize="xs"
      weight="normal"
      gapX="0.5"
      className={
        alwaysDark ? "text-white/70" : "text-slate-900/70 dark:text-white/70"
      }
      {...props}
    />
  );
}
