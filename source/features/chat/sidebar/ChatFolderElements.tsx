import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { CenteredActions } from "../../../shared/ui/CenteredActions.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ChatFolderToggle(props: ButtonProps) {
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

export function UntitledRow(props: TextProps) {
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

export function FolderChatCount(props: TextProps) {
  return <InlineRow scale="xs" nowrap rounded="full" px="1" ms="1" justify="center" {...props} />;
}

export function NewChatSection(props: StackProps) {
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

export function EmptyFolderCenteredActions({
  alwaysDark,
  ...props
}: Omit<StackProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <CenteredActions
      padding="2"
      rounded="md"
      textSize="sm"
      weight="normal"
      mb="2"
      mt="2"
      bordered
      className={
        alwaysDark
          ? "text-slate-400 border-slate-600"
          : "text-slate-500 border-slate-900/30 dark:text-slate-400 dark:border-slate-600"
      }
      {...props}
    />
  );
}

type ChatFolderHeaderProps = Omit<ComponentProps<"div">, "alwaysDark" | "isEditingTitle"> & {
  alwaysDark: boolean;
  isEditingTitle: boolean;
};

export function ChatFolderHeader({ alwaysDark, isEditingTitle, ...props }: ChatFolderHeaderProps) {
  return (
    <div
      className={joinClassNames(
        alwaysDark
          ? "text-white sm:hover:bg-white/10"
          : "text-slate-900 sm:hover:bg-slate-900/10 dark:text-white sm:dark:hover:bg-white/10",
        isEditingTitle ? null : "select-none touch-manipulation [-webkit-touch-callout:none]",
        "w-full flex items-center gap-x-1 justify-between h-fit sm:hover:rounded-lg group",
      )}
      {...props}
    />
  );
}
