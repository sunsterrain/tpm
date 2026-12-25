import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function LibraryActionLabel(props) {
  return (
    <Text
      tone="grayQuiet"
      transition="all"
      className="group-hover:text-black dark:group-hover:text-white"
      {...props}
    />
  );
}

export function CreateChatacterMenu(props) {
  return (
    <MenuTrigger
      variant="solid"
      layout="inlineCenter"
      rounded="xl"
      gap="2"
      transition="colors"
      overflowHidden
      outlineOffset
      h="10"
      joined="end"
      sideLine="start"
      className="p-2.5 border-black border-opacity-40"
      {...props}
    />
  );
}

export function AgentsCreateMenu(props) {
  return (
    <MenuPanel
      ring="black"
      placement="end"
      fill="popup"
      rounded="lg"
      offset="2"
      layer="20"
      grow="topEnd"
      quiet
      shadow="md"
      className="-me-1 dark:ring-white/[15%]"
      {...props}
    />
  );
}

export function AgentsImportJsonMenuItem(props) {
  return (
    <Button
      layout="row"
      gap="2"
      scale="sm"
      padding="md"
      wrap="nowrap"
      tone="strong"
      className="rounded-[5px] justify-end hover:bg-slate-100 dark:hover:bg-white/20"
      {...props}
    />
  );
}

export function CharacterListHeader(props) {
  return (
    <Box
      fill="main"
      align="center"
      justify="between"
      gap="5"
      px="6"
      py="4"
      hidden
      layer="10"
      insetTo="top"
      className="lg:flex lg:sticky"
      {...props}
    />
  );
}

export function StickyAgentHeaderMobileSection(props) {
  return (
    <Stack
      fill="main"
      layout="block"
      space="2"
      fullWidth
      position="sticky"
      pyLg="4"
      pb="1.5"
      pt="4"
      px="6"
      layer="10"
      insetTo="top"
      className="lg:hidden"
      {...props}
    />
  );
}

export function LibraryActionsRow(props) {
  return <Row justify="end" gap="2" grow align="none" {...props} />;
}

export function LibraryToolbarRow(props) {
  return (
    <Row
      antialiased
      rounded="xl"
      justify="start"
      fullWidth
      className="sm:w-fit"
      {...props}
    />
  );
}

export function AgentsHistoryVersionCancelButton(props) {
  return (
    <Button
      layout="inlineRow"
      tone="grayStrong"
      rounded="md"
      weight="medium"
      gap="1"
      transition="colors"
      scale="sm"
      padding="iconMd"
      box="square"
      wrap="nowrap"
      border
      blockedWhenDisabled
      line="transparent"
      className="-me-2 sm:me-0 h-fit sm:h-auto sm:aspect-auto sm:px-4 sm:py-2 sm:bg-gray-200 hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:focus-visible:ring-offset-black"
      {...props}
    />
  );
}
