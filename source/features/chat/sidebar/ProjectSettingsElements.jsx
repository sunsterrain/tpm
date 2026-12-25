import { Box } from "../../../shared/ui/Box.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { Field } from "../../../shared/ui/Field.jsx";
import { FolderOpenIcon } from "./FolderOpenIcon.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.jsx";

export function ProjectFieldTitle(props) {
  return (
    <Paragraph
      scale="sm"
      weight="semibold"
      leading="6"
      tone="strong"
      {...props}
    />
  );
}

export function ProjectSettingsFolderIcon(props) {
  return (
    <FolderOpenIcon
      className="text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectSettingsTitle(props) {
  return (
    <Field
      tone="strong"
      rounded="md"
      fullWidth
      text="base"
      weight="semibold"
      fill="clear"
      px="2"
      className="py-0.5 border-b border-blue-500 outline-none"
      {...props}
    />
  );
}

export function ProjectSettingsTitleEditButton(props) {
  return (
    <Row
      textSize="base"
      weight="semibold"
      tone="strong"
      cursor="pointer"
      extraClassName="hover:text-blue-600 dark:hover:text-blue-400"
      group
      gap="1"
      {...props}
    />
  );
}

export function ProjectIconEditMark(props) {
  return (
    <EditPencilIcon
      className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
      {...props}
    />
  );
}

export function NewSystemInstructionTextArea(props) {
  return (
    <TextAreaField
      variant="soft15"
      layout="filled"
      dimmedWhenDisabled="dark"
      text="fine"
      greyWhenDisabled
      rounded="xl"
      fullWidth
      font="normal"
      mt="2"
      leading="normal"
      block
      growWide
      className="p-2.5 min-h-[280px] max-h-[400px]"
      {...props}
    />
  );
}

export function DynamicContextCard(props) {
  return (
    <Box
      tone="strong"
      textSize="sm"
      weight="semibold"
      antialiased
      leading="6"
      {...props}
    />
  );
}
