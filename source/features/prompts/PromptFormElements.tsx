import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.tsx";
import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { SelectField } from "../../shared/ui/SelectField.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import { MinusIcon } from "../../shared/icons/MinusIcon.tsx";
import { List } from "../../shared/ui/List.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PromptEditorHeader(props: StackProps) {
  return (
    <Stack
      fill="main"
      layout="row"
      align="center"
      justify="between"
      gap="2"
      fullWidth
      position="fixed"
      px="4"
      py="3"
      pxSm="6"
      borderBottom
      layer="10"
      insetTo="top"
      {...props}
    />
  );
}

export function PromptTitleRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      truncate
      minZero
      fullWidth
      gap="1"
      weight="medium"
      className="dark:text-white"
      {...props}
    />
  );
}

export function PromptStarredIcon(props: ComponentProps<typeof StarFilledIcon>) {
  return <StarFilledIcon className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0" {...props} />;
}

export function PromptUnstarredIcon(props: ComponentProps<typeof StarOutlineIcon>) {
  return <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />;
}

export function InUseRow(props: TextProps) {
  return (
    <InlineRow
      className="sm:mt-0 -mt-1"
      gap="1"
      scale="xs"
      extraClassName="text-gray-600 dark:text-gray-400"
      {...props}
    />
  );
}

export function PromptDetailsSection(props: StackProps) {
  return <Stack layout="grid" gap="8" pb="10" px="4" pxSm="6" {...props} />;
}

export function AddNewPromptTitle(props: FieldProps) {
  return (
    <Field
      scale="roomy"
      rounded="md"
      layout="animated"
      line="gray"
      focusLineDark="blueStrong"
      fill="zincDark"
      block
      focusRing="blueStrong"
      disabledOpacity="50"
      {...props}
    />
  );
}

export function PromptSettingsIcon(props: ComponentProps<typeof SettingsGearIcon>) {
  return <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />;
}

export function PromptLibraryFormVisibilitySelect(props: FieldProps) {
  return (
    <SelectField
      scale="roomy"
      rounded="md"
      layout="animated"
      fill="zincDark"
      lineColor="gray300"
      bordered
      focusRing="blueStrong"
      className="focus:border-blue-600"
      {...props}
    />
  );
}

export function TipsSummary(props: TextProps) {
  return (
    <SummaryLine
      layout="row"
      scale="base"
      weight="medium"
      gap="1"
      rounded="md"
      py="2"
      fullWidth
      transition="all"
      cursor="default"
      turnsIcon
      {...props}
    />
  );
}

export function PromptDetailsChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className="w-5 h-5 md:w-4 md:h-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}

export function PromptExampleSummary(props: TextProps) {
  return (
    <SummaryLine
      layout="row"
      scale="sm"
      weight="medium"
      rounded="lg"
      padding="3"
      fullWidth
      fill="grayMist"
      transition="colors"
      justify="between"
      cursor="default"
      className="dark:bg-zinc-700 hover:bg-gray-200"
      {...props}
    />
  );
}

export function PromptExampleOpenIcon(props: ComponentProps<typeof PlusIcon>) {
  return (
    <PlusIcon
      className="w-5 h-5 md:w-4 md:h-4 group-open/details:hidden block transition-all"
      {...props}
    />
  );
}

export function PromptExampleCloseIcon(props: ComponentProps<typeof MinusIcon>) {
  return (
    <MinusIcon
      className="w-5 h-5 md:w-4 md:h-4 group-open/details:block hidden transition-all"
      {...props}
    />
  );
}

export function PromptExampleList(props: StackProps) {
  return <List layout="column" gapY="2" py="2" ps="7" pe="3" marker="disc" {...props} />;
}
