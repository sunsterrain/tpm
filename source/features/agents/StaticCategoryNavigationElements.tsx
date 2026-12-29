import type { ReactNode } from "react"; import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ScrollAreaScrollbar, ScrollAreaThumb } from "@radix-ui/react-scroll-area";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function CategoryTabsRow(props: ComponentProps<typeof Row>) {
  return <Row position="relative" fullWidth pt="2" pb="8" align="none" {...props} />;
}

export function CategoryNavigation(props: ComponentProps<"nav">) {
  return <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden" {...props} />;
}

export function AgentsCategoryNavItem({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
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
      className={joinClassNames(
        "dark:hover:bg-gray-600/70",
        selected ? "bg-blue-100 dark:bg-gray-600/70" : "hover:bg-gray-200",
      )}
      {...props}
    />
  );
}

export function CategoryScrollbar(props: {
  orientation?: "vertical" | "horizontal";
  children?: ReactNode;
}) {
  return (
    <ScrollAreaScrollbar
      className="flex select-none p-0.5 transition-colors ease-out dark:hover:bg-gray-800 hover:bg-gray-50 data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2"
      {...(props)}
    />
  );
}

export function CategoryScrollThumb(props: {}) {
  return (
    <ScrollAreaThumb
      className="flex-1 bg-gray-300 dark:bg-gray-600 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px]"
      {...props}
    />
  );
}

export function ViewModeSwitch(props: StackProps) {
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

export function OneAiCharacterBlockSection(props: StackProps) {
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

export function PremiumAgentNotice(props: ComponentProps<typeof Row>) {
  return <Row align="start" justify="start" gap="4" fullWidth {...props} />;
}

export function AgentCardTitleRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow leading="5" textSize="lg" weight="semibold" fullWidth gapX="2" {...props} />;
}

export function AgentCardDescription(props: StackProps) {
  return (
    <Box textSize="xs" tone="captionGray" lineClamp="2" preLine className="mb-auto" {...props} />
  );
}

export function CloneRow(props: ComponentProps<typeof SplitRow>) {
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

export function AgentsCardPinButton(props: ButtonProps) {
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

export function NoAgentsFoundColumn(props: StackProps) {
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
