import { Button } from "../../../shared/ui/Button.tsx";
import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";
import type { ThemedButtonProps } from "../../../shared/ui/ThemedButton.tsx";
import type { ComponentProps } from "react";

export function SendButton(props: ButtonProps) {
  return (
    <Button
      weight="medium"
      layout="inlineCenter"
      gap="1.5"
      scale="sm"
      padding="narrow"
      antialiased
      tone="bodyLight"
      h="9"
      leading="5"
      className="rounded-s-lg sm:px-3.5"
      {...props}
    />
  );
}

export function CancelPendingSendButton(props: ButtonProps) {
  return (
    <Button
      slateOutline
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      gap="1.5"
      transition="colors"
      scale="sm"
      box="9"
      align="center"
      antialiased
      outlineOffset
      tone="bodyLight"
      leading="5"
      joined="end"
      squareAspect
      sideLine="start"
      className="!px-0 border-slate-300 hover:bg-black/5 active:bg-black/10 dark:border-neutral-700 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"
      {...props}
    />
  );
}

export function MoreOptions(
  props: Omit<ThemedButtonProps, "as" | "size"> & { as?: any; size?: string },
) {
  return (
    <ThemedButton
      className="data-[open]:bg-blue-800 !px-0 w-9 aspect-square border-s border-black/40 disabled:border-black/5"
      {...props}
    />
  );
}

export function ChatInputOptions(props: MenuPanelProps) {
  return (
    <MenuPanel
      transition
      fade
      layer="50"
      quiet
      className="data-[closed]:scale-95 data-[closed]:transform data-[enter]:duration-100 data-[leave]:duration-75"
      {...props}
    />
  );
}

export function EnterToSendGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      columns={1}
      className="mb-1 w-[200px] ring-inset ring-1 ring-black/5 dark:ring-white/[15%] rounded-xl bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)] p-1 dark:bg-[--main-dark-popup-color]"
      {...props}
    />
  );
}

export function ChatInputEnterToSendToggle(props: ComponentProps<typeof ConfigurableToggleSwitch>) {
  return (
    <ConfigurableToggleSwitch
      className="antialiased px-2 py-0.5 text-slate-900 dark:text-white text-sm font-normal leading-5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-between gap-1"
      {...props}
    />
  );
}

export function ChatInputInsertSeparatorButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      antialiased
      tone="strong"
      rounded="lg"
      scale="sm"
      weight="normal"
      extraClassName="leading-5 data-[focus]:bg-slate-100 dark:data-[focus]:bg-white/20 dark:active:bg-white/25"
      fullWidth
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}
