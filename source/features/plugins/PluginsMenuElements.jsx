import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function PluginsNavMenu(props) {
  return (
    <MenuPanel
      surface="popup"
      maxHeight="tall"
      placement="below"
      rounded="panel"
      padding="2"
      anchorGap="4"
      layer="50"
      startFromSmall
      {...props}
    />
  );
}

export function DisableAllPluginsButton(props) {
  return (
    <Button
      variant="faint"
      layout="rowCenter"
      box="9"
      rounded="lg"
      disabledCursor
      fixedSize
      disabledFill="hoverClear"
      className="disabled:opacity-40 disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400"
      {...props}
    />
  );
}

export function NewPluginPresetButton(props) {
  return <Button variant="faint" layout="rowCenter" box="9" rounded="lg" fixedSize {...props} />;
}

export function ManagePluginsRow(props) {
  return (
    <Stack
      hoverFill="glassPressed"
      textSize="field"
      layout="row"
      align="center"
      justify="between"
      gap="2"
      fullWidth
      rounded="tenPx"
      px="2"
      py="1.5"
      cursor="pointer"
      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20"
      {...props}
    />
  );
}

export function PluginSettingsIconSlot(props) {
  return <Text layout="row" justify="center" className="w-[24px] h-[24px]" {...props} />;
}

export function PluginsDropdown({ hiddenOnMobile, ...props }) {
  return (
    <Dropdown position="fromSmall" className={hiddenOnMobile ? "hidden sm:block" : ""} {...props} />
  );
}

export function PluginCountBadge({ active, ...props }) {
  return (
    <InlineRow
      rounded="full"
      justify="center"
      padding="4px"
      className={active ? "bg-blue-600" : "dark:bg-slate-400 bg-slate-900/50"}
      {...props}
    />
  );
}
