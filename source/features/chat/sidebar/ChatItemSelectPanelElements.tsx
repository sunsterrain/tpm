import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { StarFilledIcon } from "../../../shared/icons/StarFilledIcon.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

type ChatItemFrameProps = Omit<
  ComponentProps<typeof Row>,
  "alwaysDark" | "selected" | "tabIndex"
> & {
  alwaysDark: boolean;
  selected: boolean;
  tabIndex?: any;
};

export function ChatItemFrame({ alwaysDark, selected, ...props }: ChatItemFrameProps) {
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

export function NewChatColumn(props: StackProps) {
  return <Column gapY="1" textAlign="start" fullWidth minZero {...props} />;
}

export function NewChatSection(props: StackProps) {
  return <Stack fullWidth textSize="sm" truncate className="[unicode-bidi:plaintext]" {...props} />;
}

export function ChatItemFavoriteButton(props: ComponentProps<typeof IconButton>) {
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

export function StarredChatIcon(props: ComponentProps<typeof StarFilledIcon>) {
  return <StarFilledIcon className="text-amber-400 w-5 h-5 md:w-4 md:h-4" {...props} />;
}

export function ChatItemTitleArea(props: StackProps) {
  return <Stack grow fullWidth minZero className="h-5" {...props} />;
}

export function ChatItemTagsList(props: ComponentProps<typeof Row>) {
  return (
    <Row textSize="xs" tone="grayFaint" weight="normal" spaceX="1" overflow="xAuto" {...props} />
  );
}

export function ChatItemTagButton(props: ButtonProps) {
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

type NoMessagesRowProps = Omit<ComponentProps<typeof SplitRow>, "alwaysDark"> & {
  alwaysDark: boolean;
};

export function NoMessagesRow({ alwaysDark, ...props }: NoMessagesRowProps) {
  return (
    <SplitRow
      minZero
      textSize="xs"
      weight="normal"
      gapX="0.5"
      className={alwaysDark ? "text-white/70" : "text-slate-900/70 dark:text-white/70"}
      {...props}
    />
  );
}
