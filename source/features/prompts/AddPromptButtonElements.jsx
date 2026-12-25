import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { TagIcon } from "../../shared/icons/TagIcon.jsx";

export function PromptLibraryColumn(props) {
  return (
    <Column
      align="start"
      justify="between"
      gap="4"
      gapSm="2"
      responsiveRow
      {...props}
    />
  );
}

export function PhoneFilterPanel(props) {
  return (
    <Stack
      layout="block"
      fullWidth
      from="onlyPhone"
      className="sm:w-0"
      {...props}
    />
  );
}

export function AddPromptRow(props) {
  return (
    <Row
      align="end"
      justify="end"
      gap="2"
      fullWidth
      className="sm:w-fit"
      {...props}
    />
  );
}

export function PromptFilterRow(props) {
  return (
    <Row
      className="sm:justify-normal"
      justify="end"
      gap="2"
      gapSm="4"
      fullWidth
      {...props}
    />
  );
}

export function PromptTagFilter(props) {
  return (
    <Stack
      align="center"
      justify="end"
      gap="2"
      gapSm="4"
      className="sm:justify-normal"
      {...props}
    />
  );
}

export function PromptTagDropdown(props) {
  return (
    <Dropdown
      position="relative"
      layout="inline"
      align="start"
      className="self-stretch"
      {...props}
    />
  );
}

export function PromptLibraryTagFilterButton(props) {
  return (
    <MenuTrigger
      layout="row"
      padding="cozy"
      rounded="lg"
      gap="1.5"
      scale="sm"
      truncate
      border
      line="medium"
      fullHeight
      className="dark:border-gray-700 dark:bg-zinc-800"
      {...props}
    />
  );
}

export function TagFilterIcon(props) {
  return (
    <TagIcon
      className="dark:text-gray-400 text-gray-600 h-4 w-4 shrink-0"
      {...props}
    />
  );
}

export function TagFilterChevron(props) {
  return (
    <ChevronDownIcon
      className="ms-2 -me-1 h-3 w-3 sm:h-4 sm:w-4 shrink-0 dark:text-gray-400 text-gray-700"
      {...props}
    />
  );
}

export function PromptLibraryTagFilterMenu(props) {
  return (
    <MenuPanel
      placement="start"
      rounded="md"
      offset="2"
      layer="20"
      grow="topStart"
      scroll="auto"
      quiet
      shadow="lg"
      className="max-h-[300px] bg-white dark:bg-zinc-800 dark:ring-gray-700 ring-1 ring-gray-200"
      {...props}
    />
  );
}

export function PromptLibraryTagFilterMenuItem(props) {
  return (
    <Row
      px="3"
      py="2"
      textSize="sm"
      className="dark:hover:bg-white/20 hover:bg-gray-100"
      rounded="md"
      extraClassName="transition-all"
      {...props}
    />
  );
}

export function SortCharactersSelect(props) {
  return (
    <select
      className="self-stretch flex w-fit rounded-lg py-2 ps-3 pe-7 sm:pe-8 border-gray-300 dark:border-gray-700 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
      {...props}
    />
  );
}

export function PromptViewSwitch(props) {
  return (
    <Box
      hoverFill="grayZinc"
      from="smallFlex"
      rounded="md"
      fitWidth
      group
      tone="captionGray"
      transition="colors"
      justifySm="center"
      {...props}
    />
  );
}

export function PromptLibraryLayoutButton(props) {
  return (
    <Button
      rounded="md"
      padding="slim"
      border
      line="transparent"
      fullHeight
      {...props}
    />
  );
}

export function ActivePromptTag(props) {
  return (
    <Stack
      tone="grayLabel"
      layout="inline"
      align="center"
      rounded="md"
      textSize="xs"
      weight="medium"
      gapX="1.5"
      px="2"
      py="1"
      cursor="default"
      transition="all"
      className="ring-1 ring-inset ring-gray-200 focus-visible:outline-gray-600 dark:ring-gray-600"
      {...props}
    />
  );
}

export function PromptLibraryTagFilterRemoveButton(props) {
  return (
    <Button
      hoverTone="black"
      transition="colors"
      position="relative"
      layer="10"
      {...props}
    />
  );
}

export function WarningTriangleIconRow(props) {
  return (
    <CenteredRow
      gap="2"
      tone="error"
      rounded="lg"
      padding="4"
      extraClassName="bg-red-500/10"
      fullWidth
      {...props}
    />
  );
}

export function NothingFoundForCard(props) {
  return (
    <Box
      tone="grayBody"
      line="grayZincStrong"
      padding="4"
      rounded="lg"
      textAlign="center"
      bordered
      dashed
      {...props}
    />
  );
}

export function PromptLibraryPromptItemColumn(props) {
  return (
    <Column
      justify="between"
      gap="4"
      fullWidth
      padding="4"
      rounded="xl"
      bordered
      fullHeight
      group
      line="grayMid"
      transition="all"
      className="hover:shadow-md"
      {...props}
    />
  );
}

export function VariableRow(props) {
  return (
    <Row gap="4" minZero justify="between" fullWidth align="none" {...props} />
  );
}

export function PromptCardTitle(props) {
  return (
    <Heading
      level={3}
      truncate
      leading="5"
      scale="lg"
      weight="semibold"
      {...props}
    />
  );
}

export function VariableSection(props) {
  return (
    <Stack
      tone="grayMuted"
      layout="row"
      align="center"
      justify="end"
      gapX="2"
      nowrap
      className="sm:opacity-0 sm:w-0 group-hover:opacity-100 group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto"
      {...props}
    />
  );
}

export function PromptLibraryPromptRowActionsPanel(props) {
  return (
    <Box from="smallFlex" align="center" className="sm:w-auto w-0" {...props} />
  );
}

export function PromptCardDescription(props) {
  return (
    <Paragraph
      scale="sm"
      lineClamp="1"
      className="first-letter:capitalize text-gray-800 dark:text-gray-300"
      {...props}
    />
  );
}

export function PromptLibraryPromptTagButton(props) {
  return (
    <Button
      layout="inlineRow"
      padding="mini"
      tone="grayLabel"
      rounded="md"
      weight="medium"
      transition="all"
      scale="xs"
      gapX="1.5"
      className="whitespace-normal sm:whitespace-nowrap ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus-visible:outline-gray-600 dark:hover:bg-gray-600/30 dark:ring-gray-600"
      {...props}
    />
  );
}

export function PromptLibraryPromptActionsPanel(props) {
  return (
    <Stack
      align="center"
      justify="between"
      gap="4"
      fullWidth
      pt="3"
      borderTop
      layout="row"
      line="grayFaint"
      className="dark:border-zinc-800"
      {...props}
    />
  );
}
