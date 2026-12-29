import { Row } from "../../shared/ui/Row.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function YourAiAgentsColumn(props: StackProps) {
  return <Column align="center" justify="center" gapY="4" pt="8" {...props} />;
}

export function YourAiAgentsSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      textSize="base"
      weight="semibold"
      nowrap
      className="md:text-lg leading-7 font-inter"
      {...props}
    />
  );
}

export function AgentsPinnedCancelButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      rounded="lg"
      weight="semibold"
      layout="row"
      scale="sm"
      outlineOffset
      h="9"
      outlineColor="slateMid"
      leading="5"
      className="px-3.5 dark:outline-slate-400"
      {...props}
    />
  );
}

export function AgentsPinnedSaveButton(props: ButtonProps) {
  return (
    <Button
      variant="blue"
      layout="row"
      rounded="lg"
      weight="semibold"
      scale="sm"
      outlineOffset
      h="9"
      leading="5"
      className="px-3.5"
      {...props}
    />
  );
}

function getEditingClass({ isEditing, isList }: { isEditing: boolean; isList: boolean }) {
  if (!isEditing) return "cursor-pointer";
  const frame =
    "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab";
  return isList ? `${frame} py-[calc(0.5rem-1px)] ps-[29px] pe-7` : `${frame} p-[calc(0.5rem-1px)]`;
}

type SingleCharacterContainerProps = Omit<StackProps, "isEditing" | "isList" | "tabIndex"> & {
  isEditing: boolean;
  isList: boolean;
  tabIndex?: any;
};

/** Card of one pinned agent; gets a frame and a grab cursor while the list is being edited. */
export function SingleCharacterContainer({
  isEditing,
  isList,
  ...props
}: SingleCharacterContainerProps) {
  return (
    <Stack
      layout="inline"
      fullWidth
      position="relative"
      rounded="lg"
      fullHeight
      group
      justify={isList ? "start" : "center"}
      align={isList ? undefined : "center"}
      minHeight="76px"
      className={getEditingClass({ isEditing, isList })}
      {...props}
    />
  );
}

export function AgentsPinnedUnpinButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      tone="strong"
      hoverFill="glass"
      rounded="full"
      padding="square2"
      position="absolute"
      className="top-1 end-1 active:bg-slate-900/25 dark:active:bg-white/25"
      {...props}
    />
  );
}

export function PinnedCharacterList(props: StackProps) {
  return <Box align="start" justify="start" gap="1" className="flex-col" {...props} />;
}

export function CharacterTitle(props: StackProps) {
  return <Box tone="strong" textSize="base" weight="semibold" lineClamp="1" {...props} />;
}

type PinnedCharactersHeadingProps = Omit<ComponentProps<typeof Row>, "isEditing"> & {
  isEditing: boolean;
};

export function PinnedCharactersHeading({ isEditing, ...props }: PinnedCharactersHeadingProps) {
  return (
    <Row
      group
      align="none"
      className={isEditing ? "flex-col space-y-0.5 items-start" : "items-center gap-2 sm:gap-4"}
      {...props}
    />
  );
}
