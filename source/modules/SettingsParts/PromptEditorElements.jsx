import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { Field } from "../components/ui/Field.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { List } from "../components/ui/List.jsx";
import { MinusIcon } from "../icons/MinusIcon.jsx";
import { PencilSparkleIcon } from "../Settings.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";

export function PromptEditorHeader(props) {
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

export function PromptTitleRow(props) {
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

export function PromptStarredIcon(props) {
  return (
    <StarFilledIcon
      className="w-5 h-5 md:w-4 md:h-4 text-yellow-500 shrink-0"
      {...props}
    />
  );
}

export function PromptUnstarredIcon(props) {
  return (
    <StarOutlineIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />
  );
}

export function InUseRow(props) {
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

export function PromptDetailsSection(props) {
  return <Stack layout="grid" gap="8" pb="10" px="4" pxSm="6" {...props} />;
}

export function PromptEditIcon(props) {
  return (
    <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />
  );
}

export function AddNewPromptTitle(props) {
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

export function PromptSettingsIcon(props) {
  return (
    <SettingsGearIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />
  );
}

export function PromptLibraryFormVisibilitySelect(props) {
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

export function TipsSummary(props) {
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

export function PromptDetailsChevron(props) {
  return (
    <ChevronRightIcon
      className="w-5 h-5 md:w-4 md:h-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}

export function PromptExampleSummary(props) {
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

export function PromptExampleOpenIcon(props) {
  return (
    <PlusIcon
      className="w-5 h-5 md:w-4 md:h-4 group-open/details:hidden block transition-all"
      {...props}
    />
  );
}

export function PromptExampleCloseIcon(props) {
  return (
    <MinusIcon
      className="w-5 h-5 md:w-4 md:h-4 group-open/details:block hidden transition-all"
      {...props}
    />
  );
}

export function PromptExampleList(props) {
  return (
    <List
      layout="column"
      gapY="2"
      py="2"
      ps="7"
      pe="3"
      marker="disc"
      {...props}
    />
  );
}
