import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ScrollAreaScrollbar } from "@radix-ui/react-scroll-area";
import { ScrollAreaThumb } from "@radix-ui/react-scroll-area";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function CategoryTabsRow(props) {
  return (
    <Row position="relative" fullWidth pt="2" pb="8" align="none" {...props} />
  );
}

export function CategoryNavigation(props) {
  return <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden" {...props} />;
}

export function AgentsCategoryNavItem(props) {
  return (
    <Button
      padding="slim"
      rounded="md"
      weight="medium"
      fullWidth
      transition="all"
      scale="sm"
      align="start"
      cursor="default"
      truncate
      outlineColor="blueBright"
      {...props}
    />
  );
}

export function CategoryScrollbar(props) {
  return (
    <ScrollAreaScrollbar
      className="flex select-none p-0.5 transition-colors ease-out dark:hover:bg-gray-800 hover:bg-gray-50 data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2"
      {...props}
    />
  );
}

export function CategoryScrollThumb(props) {
  return (
    <ScrollAreaThumb
      className="flex-1 bg-gray-300 dark:bg-gray-600 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px]"
      {...props}
    />
  );
}

export function ViewModeSwitch(props) {
  return (
    <Stack
      hoverFill="grayZinc"
      layout="row"
      rounded="base"
      fitWidth
      group
      tone="captionGray"
      transition="colors"
      clickThrough
      opacity="none"
      justifySm="center"
      className="@[640px]:pointer-events-auto @[640px]:opacity-100"
      {...props}
    />
  );
}

export function SortCharactersSelect(props) {
  return (
    <select
      className="block w-fit rounded-md py-1.5 ps-2 pe-8 text-gray-700 dark:text-white border border-gray-200 dark:border-zinc-600 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
      {...props}
    />
  );
}

export function OneAiCharacterBlockSection(props) {
  return (
    <Stack
      layout="column"
      line="grayMid"
      align="start"
      justify="between"
      fullWidth
      padding="4"
      rounded="xl"
      textAlign="start"
      overflow="hidden"
      bordered
      transition="all"
      className="hover:shadow-md"
      {...props}
    />
  );
}

export function PremiumAgentNotice(props) {
  return <Row align="start" justify="start" gap="4" fullWidth {...props} />;
}

export function AgentCardTitleRow(props) {
  return (
    <SplitRow
      leading="5"
      textSize="lg"
      weight="semibold"
      fullWidth
      gapX="2"
      {...props}
    />
  );
}

export function AgentCardDescription(props) {
  return (
    <Box
      textSize="xs"
      tone="captionGray"
      lineClamp="2"
      preLine
      className="mb-auto"
      {...props}
    />
  );
}

export function CloneRow(props) {
  return (
    <SplitRow
      gap="5"
      mt="5"
      pt="3.5"
      fullWidth
      borderTop
      line="grayFaint"
      className="dark:border-zinc-800"
      {...props}
    />
  );
}

export function AgentsCardPinButton(props) {
  return (
    <Button
      padding="iconLg"
      outlineOffset
      blockedWhenDisabled
      outlineColor="blueBright"
      disabledTone="pale"
      {...props}
    />
  );
}

export function NoAgentsFoundColumn(props) {
  return (
    <Column
      className="-ms-[50%]"
      pt="10"
      fullWidth
      mx="auto"
      align="center"
      justify="center"
      gap="2"
      extraClassName="text-gray-600 dark:text-gray-300"
      {...props}
    />
  );
}
