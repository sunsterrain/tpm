import { Button } from "../../components/ui/Button.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function NewChatCard(props) {
  return (
    <ContainerBox
      className="jsx-7078ffb922cb3c38"
      layout="row"
      align="center"
      justify="center"
      gapX="2"
      {...props}
    />
  );
}

export function SearchChatsSection(props) {
  return (
    <Stack
      h="11"
      className="jsx-7078ffb922cb3c38"
      justify="start"
      align="center"
      gap="2"
      layout="inline"
      fullWidth
      {...props}
    />
  );
}

export function SidebarTagFilterButton(props) {
  return (
    <Button
      layout="row"
      gap="space1"
      scale="xs"
      cursor="default"
      wrap="nowrap"
      tone="white"
      px="1"
      className="jsx-7078ffb922cb3c38 py-[2px] rounded-sm hover:opacity-70"
      {...props}
    />
  );
}

export function SidebarModelFilterButton(props) {
  return (
    <Button
      layout="row"
      gap="space1"
      scale="xs"
      cursor="default"
      wrap="nowrap"
      tone="white"
      maxWidth="full"
      px="1"
      className="jsx-7078ffb922cb3c38 bg-slate-500 py-[2px] rounded-sm hover:opacity-70"
      {...props}
    />
  );
}

export function SidebarBulkActionMenu(props) {
  return (
    <MenuTrigger
      layout="rowCenter"
      rounded="lg"
      weight="semibold"
      fullWidth
      transition="all"
      scale="sm"
      align="center"
      cursor="default"
      border
      gapX="1.5"
      group
      pe="2.5"
      h="9"
      disabledFill="clear"
      {...props}
    />
  );
}
