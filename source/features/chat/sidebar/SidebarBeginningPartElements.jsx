import { Box } from "../../../shared/ui/Box.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { ContainerBox } from "../../../shared/ui/ContainerBox.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function NewChatCard(props) {
  return <ContainerBox layout="row" align="center" justify="center" gapX="2" {...props} />;
}

export function SearchChatsSection(props) {
  return (
    <Stack h="11" justify="start" align="center" gap="2" layout="inline" fullWidth {...props} />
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
      className="py-[2px] rounded-sm hover:opacity-70"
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
      className="bg-slate-500 py-[2px] rounded-sm hover:opacity-70"
      {...props}
    />
  );
}

export function SidebarBulkActionMenu({ alwaysDark, ...props }) {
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
      className={
        alwaysDark
          ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25"
          : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
      }
      {...props}
    />
  );
}

export function SidebarTopArea({ alwaysDark, ...props }) {
  return (
    <Box
      space="3"
      padding="2"
      className={alwaysDark ? "bg-[--workspace-color]" : "bg-slate-100 dark:bg-[--workspace-color]"}
      {...props}
    />
  );
}
