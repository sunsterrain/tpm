import { Button } from "../../shared/ui/Button.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Preformatted } from "../../shared/ui/Preformatted.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { DropdownProps } from "../../shared/ui/Dropdown.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function DefaultCard(props: ComponentProps<typeof ContainerBox>) {
  return (
    <ContainerBox
      gap="4"
      py="4"
      className="bg-slate-50 dark:bg-white/5"
      layout="column"
      extraClassName="sm:h-full"
      fullWidth
      rounded="xl"
      {...props}
    />
  );
}

export function DefaultSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="1"
      rounded="full"
      py="1"
      cursor="default"
      ps="1.5"
      pe="2"
      className="bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-200"
      {...props}
    />
  );
}

export function ModelsDetailMultiDefaultMenu(props: DropdownProps) {
  return (
    <Dropdown position="relative" layout="row" className="border-s border-gray-200" {...props} />
  );
}

export function ModelsDetailMultiDefaultMenuItems(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      layout="column"
      rounded="xl"
      padding="1"
      offset="1"
      layer="50"
      gap="1"
      {...props}
    />
  );
}

export function ModelsDetailMultiDefaultToggleMenuItem(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      layout="row"
      gap="2"
      transition="colors"
      scale="sm"
      padding="cozy"
      align="start"
      antialiased
      tone="strong"
      focusRow="glass"
      {...props}
    />
  );
}

export function PricingSection(props: StackProps) {
  return <Stack px="4" pb="6" grow overflow="yAuto" scrollbar {...props} />;
}

export function PricingGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid columns={3} gap={4} className="w-full max-w-md" {...props} />;
}

export function ModelFactValue(props: TextProps) {
  return (
    <Paragraph weight="medium" tone="strong" breakWords className="sm:break-normal" {...props} />
  );
}

export function CapabilityIconFrame(props: TextProps) {
  return <Text padding="1" rounded="md" className="bg-green-100 dark:bg-green-800" {...props} />;
}

export function JsonSourceGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid columns={3} gap={4} className="max-w-md w-full" {...props} />;
}

export function ModelJsonView(props: TextProps) {
  return (
    <Preformatted
      fill="slateGlass"
      scale="xs"
      rounded="xl"
      padding="3"
      fullWidth
      scroll="auto"
      wrapText="keepLoose"
      {...props}
    />
  );
}
