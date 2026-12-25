import { Box } from "../../../shared/ui/Box.jsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.jsx";
import { FolderOpenIcon } from "./FolderOpenIcon.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { PopoverTrigger } from "../../../shared/ui/PopoverTrigger.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function ProjectInfoButton(props) {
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

export function ProjectFolderOpenIcon(props) {
  return (
    <FolderOpenIcon
      className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectFolderIcon(props) {
  return (
    <FolderFilledIcon
      className="dark:text-slate-400 text-slate-500 h-5 w-5 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectInfoDivider(props) {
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

export function DetailsText(props) {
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

export function ProjectInfoHint(props) {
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
