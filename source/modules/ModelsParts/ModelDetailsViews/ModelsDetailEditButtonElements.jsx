import { Button } from "../../components/ui/Button.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Preformatted } from "../../components/ui/Preformatted.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function DefaultCard(props) {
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

export function DefaultSection(props) {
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

export function ModelsDetailMultiDefaultMenu(props) {
  return (
    <Dropdown
      position="relative"
      layout="row"
      className="border-s border-gray-200"
      {...props}
    />
  );
}

export function ModelsDetailMultiDefaultMenuItems(props) {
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

export function ModelsDetailMultiDefaultToggleMenuItem(props) {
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

export function PricingSection(props) {
  return <Stack px="4" pb="6" grow overflow="yAuto" scrollbar {...props} />;
}

export function PricingGrid(props) {
  return (
    <ResponsiveGrid
      columns={3}
      gap={4}
      className="w-full max-w-md"
      {...props}
    />
  );
}

export function ModelFactValue(props) {
  return (
    <Paragraph
      weight="medium"
      tone="strong"
      breakWords
      className="sm:break-normal"
      {...props}
    />
  );
}

export function CapabilityIconFrame(props) {
  return (
    <Text
      padding="1"
      rounded="md"
      className="bg-green-100 dark:bg-green-800"
      {...props}
    />
  );
}

export function JsonSourceGrid(props) {
  return (
    <ResponsiveGrid
      columns={3}
      gap={4}
      className="max-w-md w-full"
      {...props}
    />
  );
}

export function ModelJsonView(props) {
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
