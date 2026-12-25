import { Button } from "../../../shared/ui/Button.jsx";
import { CenteredActions } from "../../../shared/ui/CenteredActions.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function ChatFolderToggle(props) {
  return (
    <Button
      padding="y2"
      ps="2"
      cursor="default"
      layout="rowStart"
      extraClassName="space-x-2 min-w-0"
      fullWidth
      scale="sm"
      {...props}
    />
  );
}

export function UntitledRow(props) {
  return (
    <InlineRow
      align="start"
      className="space-y-1"
      fullWidth
      minZero
      extraClassName="justify-center"
      {...props}
    />
  );
}

export function FolderChatCount(props) {
  return (
    <InlineRow
      scale="xs"
      nowrap
      rounded="full"
      px="1"
      ms="1"
      justify="center"
      {...props}
    />
  );
}

export function NewChatSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      gapX="0.5"
      transition="some"
      pe="2"
      className="sm:opacity-0 group-hover:opacity-100"
      {...props}
    />
  );
}

export function EmptyFolderCenteredActions(props) {
  return (
    <CenteredActions
      padding="2"
      rounded="md"
      textSize="sm"
      weight="normal"
      mb="2"
      mt="2"
      bordered
      {...props}
    />
  );
}
