import { Button } from "../../../shared/ui/Button.jsx";
import { CloseIcon } from "../../../shared/icons/ReactIconsFiveGlyphPack.js";
import { MenuItem } from "@headlessui/react";
import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function AiAgentEditorHeader(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="between"
      gap="5"
      fullWidth
      position="fixed"
      px="5"
      py="3"
      borderBottom
      fill="white"
      layer="10"
      {...props}
    />
  );
}

export function AgentHeaderTitle(props) {
  return (
    <Row
      truncate
      className="max-w-[130px] sm:max-w-sm lg:max-w-md"
      fullWidth
      gap="1"
      weight="medium"
      extraClassName="dark:text-white"
      cursor="default"
      {...props}
    />
  );
}

export function AgentsEditorHistoryButton(props) {
  return (
    <MenuTrigger
      layout="rowCenter"
      insetRing
      rounded="md"
      tone="grayFaint"
      fill="white"
      className="p-2.5 ring-gray-300 hover:bg-gray-50"
      {...props}
    />
  );
}

export function AgentsEditorHistoryMenu(props) {
  return (
    <MenuPanel
      surface="popup"
      tone="strong"
      rounded="xl"
      padding="2"
      anchorGap="1"
      placement="floating"
      layer="50"
      {...props}
    />
  );
}

export function ChangeHistorySection(props) {
  return (
    <Stack antialiased textSize="sm" weight="semibold" padding="2" {...props} />
  );
}

export function ButtonMenuItem(props) {
  return (
    <MenuItem
      className="border-b border-gray-200 dark:border-zinc-700 pb-2 last:border-b-0 data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-800 transition-colors cursor-pointer"
      {...props}
    />
  );
}

export function AgentsEditorHistoryMenuItem(props) {
  return (
    <Button
      scale="sm"
      layout="plainRow"
      gapX="2"
      justify="between"
      className="items-baseline gap-y-1"
      fullWidth
      align="start"
      padding="slim"
      {...props}
    />
  );
}

export function AmountText(props) {
  return (
    <Text
      tone="grayFaint"
      scale="xs"
      align="end"
      mono
      className="dark:text-zinc-500 w-4"
      {...props}
    />
  );
}

export function CurrentVersionText(props) {
  return (
    <Text
      ms="2"
      inlineBlock
      scale="xs"
      extraClassName="text-green-500"
      weight="medium"
      {...props}
    />
  );
}

export function AgentHeaderActions(props) {
  return <Row gap="2" ps="10" className="sm:ps-6" noShrink {...props} />;
}

export function PhoneCloseIcon(props) {
  return <CloseIcon className="block sm:hidden h-5 w-5 shrink-0" {...props} />;
}
