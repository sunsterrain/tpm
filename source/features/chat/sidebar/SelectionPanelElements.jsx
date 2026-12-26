import { Box } from "../../../shared/ui/Box.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function TextSelectionPanelBox(props) {
  return (
    <div
      className="fixed z-[300] animate-in fade-in slide-in-from-bottom-2 duration-200"
      {...props}
    />
  );
}

export function QuoteSection(props) {
  return (
    <Stack
      ringLine="glass"
      tone="strong"
      fill="popup"
      layout="row"
      align="center"
      gap="0.5"
      padding="1"
      rounded="xl"
      shadow="lg"
      {...props}
    />
  );
}

export function SelectionDivider(props) {
  return (
    <Box
      noShrink
      fill="slatePlain"
      className="h-4 w-px dark:bg-white/15"
      {...props}
    />
  );
}

export function SelectionMoreTrigger(props) {
  return (
    <MenuTrigger
      variant="soft"
      layout="rowCenter"
      focusOutline="blue"
      box="8"
      tone="soft"
      rounded="lg"
      transition="colors"
      padding="iconLg"
      touch
      className="data-[open]:bg-slate-900/10 dark:data-[open]:bg-white/10"
      {...props}
    />
  );
}

export function SelectionMoreMenuPanel(props) {
  return <MenuPanel placement="floating" offset="2" quiet {...props} />;
}

export function HideMenuCard(props) {
  return (
    <Box
      ringLine="glass"
      tone="strong"
      fill="popup"
      padding="1"
      rounded="xl"
      shadow="lg"
      {...props}
    />
  );
}

export function TextSelectionHideMenuItem({ focus, ...props }) {
  return (
    <Button
      rounded="lg"
      layout="row"
      gap="1.5"
      fullWidth
      transition="colors"
      scale="sm"
      padding="chip"
      wrap="nowrap"
      className={focus ? "bg-slate-900/10 dark:bg-white/10" : ""}
      {...props}
    />
  );
}
