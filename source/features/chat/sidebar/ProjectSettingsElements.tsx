import { Box } from "../../../shared/ui/Box.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { FolderOpenIcon } from "./FolderOpenIcon.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ProjectFieldTitle(props: TextProps) {
  return <Paragraph scale="sm" weight="semibold" leading="6" tone="strong" {...props} />;
}

export function ProjectSettingsFolderIcon(props: ComponentProps<typeof FolderOpenIcon>) {
  return (
    <FolderOpenIcon
      className="text-slate-600 dark:text-slate-400 h-8 w-8 flex-shrink-0"
      {...props}
    />
  );
}

export function ProjectSettingsTitle(props: Omit<FieldProps, "value"> & { value?: any }) {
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

export function ProjectSettingsTitleEditButton(props: ComponentProps<typeof Row>) {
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

export function ProjectIconEditMark(props: ComponentProps<typeof EditPencilIcon>) {
  return (
    <EditPencilIcon
      className="w-4 h-4 text-slate-600 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
      {...props}
    />
  );
}

export function NewSystemInstructionTextArea(props: FieldProps) {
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

export function DynamicContextCard(props: StackProps) {
  return <Box tone="strong" textSize="sm" weight="semibold" antialiased leading="6" {...props} />;
}
