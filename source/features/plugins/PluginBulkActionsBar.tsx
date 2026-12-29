import type { Plugin } from "../../shared/types"; import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.tsx";
import { ListMenuItem } from "../../shared/ui/ListMenuItem.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ProhibitedIcon } from "../../shared/icons/ProhibitedIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { SureRow, UninstallRow } from "./PluginsManagerStoreTabElements.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import type { MouseEvent } from "react";

interface PluginBulkActionsBarProps {
  selectedPluginIDs: Set<string>;
  allPlugins: Plugin[];
  setEnabledPluginsMap: (nextStateOrUpdater: (previousEnabledPluginsMap: any) => any) => void;
  stopBulkAction: (event?: MouseEvent<HTMLButtonElement>) => void;
  scheduleSync: () => void;
  managed?: boolean;
  isBulkUpdating: boolean;
  handleConfirmed: () => Promise<void>;
}

export function PluginBulkActionsBar({
  selectedPluginIDs,
  allPlugins,
  setEnabledPluginsMap,
  stopBulkAction,
  scheduleSync,
  managed,
  isBulkUpdating,
  handleConfirmed,
}: PluginBulkActionsBarProps) {
  const setSelectedPluginsEnabled = (isEnabled: boolean) => {
    const matchingPlugins = allPlugins.filter((plugin) => selectedPluginIDs.has(plugin.uuid));
    setEnabledPluginsMap((previousEnabledPluginsMap) => {
      const result = {
        ...previousEnabledPluginsMap,
      };
      matchingPlugins.forEach((item) => {
        result[item.id] = {
          enabled: isEnabled,
        };
      });
      return result;
    });
    stopBulkAction();
    scheduleSync();
  };
  return (
    <Dropdown position="relative" grow="fill" fullWidth key="bulk-action-menu">
      <BulkActionsTrigger
        data-element-id="plugins-manager-bulk-actions-menu-button"
        disabled={!selectedPluginIDs.size}
      >
        <InlineRow gap="2" px="2">
          <Trans id="knMzjB" /* Bulk action */ />
          <SelectionCountBadge>
            <span>{selectedPluginIDs.size}</span>
          </SelectionCountBadge>
        </InlineRow>
        <Text padding="0.5">
          <ChevronDownIcon size="5" />
        </Text>
      </BulkActionsTrigger>
      <ScrollingMenuPanel data-element-id="plugins-manager-bulk-actions-menu" gap="1">
        <ListMenuItem
          icon={<CheckIcon size="4" />}
          data-element-id="plugins-manager-bulk-enable-menu-item"
          onClick={() => setSelectedPluginsEnabled(true)}
        >
          <Trans id="PaQ3df" /* Enable */ />
        </ListMenuItem>
        <ListMenuItem
          icon={<ProhibitedIcon size="4" />}
          data-element-id="plugins-manager-bulk-disable-menu-item"
          onClick={() => setSelectedPluginsEnabled(false)}
        >
          <Trans id="cO9-2L" /* Disable */ />
        </ListMenuItem>
        {managed ||
        isBulkUpdating ||
        !allPlugins.some(
          (plugin) =>
            selectedPluginIDs.has(plugin.uuid) &&
            !plugin.internalPlugin &&
            plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
        ) ? null : (
          <ConfirmationButton
            data-element-id="plugins-manager-bulk-uninstall-menu-item"
            as="div"
            onConfirmed={handleConfirmed}
            fullWidth
            confirmText={() => (
              <SureRow>
                <TrashIcon size="4" />
                <Trans id="Aqw8Kb" /* Sure? */ />
              </SureRow>
            )}
          >
            <UninstallRow>
              <TrashIcon size="4" />
              <Trans id="fo0VXg" /* Uninstall */ />
            </UninstallRow>
          </ConfirmationButton>
        )}
      </ScrollingMenuPanel>
    </Dropdown>
  );
}
