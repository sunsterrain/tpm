import { Box } from "../../../shared/ui/Box.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";
import { FolderOpenIcon } from "./FolderOpenIcon.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { PopoverTrigger } from "../../../shared/ui/PopoverTrigger.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { PopoverTriggerProps } from "../../../shared/ui/PopoverTrigger.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ProjectInfoButton(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      variant="toolbarLight"
      layout="inlineCenter"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      transition="colors"
      padding="iconMd"
      cursor="default"
      outlineOffset
      gapX="1.5"
      {...props}
    />
  );
}

export function ProjectFolderOpenIcon(props: ComponentProps<typeof FolderOpenIcon>) {
  return (
    <FolderOpenIcon
      className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectFolderIcon(props: ComponentProps<typeof FolderFilledIcon>) {
  return (
    <FolderFilledIcon
      className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectInfoDivider(props: TextProps) {
  return (
    <Text
      my="2"
      fullWidth
      className="h-px"
      flex
      extraClassName="bg-slate-200 dark:bg-slate-700"
      {...props}
    />
  );
}

export function DetailsText(props: TextProps) {
  return (
    <Paragraph
      tone="soft"
      scale="xs"
      weight="medium"
      px="2"
      tracking="tight"
      className="pt-2"
      {...props}
    />
  );
}

export function ProjectInfoHint(props: StackProps) {
  return (
    <Box
      tone="label"
      padding="2"
      rounded="lg"
      textSize="xs"
      fill="slateMist"
      className="dark:bg-white/15"
      {...props}
    />
  );
}
