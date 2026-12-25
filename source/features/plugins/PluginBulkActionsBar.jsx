import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { ListActionMenuItem } from "../../shared/ui/buttons/ListActionMenuItem.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ProhibitedIcon } from "../../shared/icons/ProhibitedIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { SureRow, UninstallRow } from "./PluginsManagerStoreTabElements.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function PluginBulkActionsBar({
  selectedPluginIDs,
  allPlugins,
  setEnabledPluginsMap,
  stopBulkAction,
  scheduleSync,
  managed,
  isBulkUpdating,
  handleConfirmed,
}) {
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
          <ChevronDownIcon className="w-5 h-5" />
        </Text>
      </BulkActionsTrigger>
      <ScrollingMenuPanel data-element-id="plugins-manager-bulk-actions-menu" gap="1">
        <MenuItem>
          <ListActionMenuItem
            data-element-id="plugins-manager-bulk-enable-menu-item"
            onClick={() => {
              const matchingPlugins = allPlugins.filter((plugin) =>
                selectedPluginIDs.has(plugin.uuid),
              );
              setEnabledPluginsMap((previousEnabledPluginsMap) => {
                const result = {
                  ...previousEnabledPluginsMap,
                };
                matchingPlugins.forEach((item) => {
                  result[item.id] = {
                    enabled: true,
                  };
                });
                return result;
              });
              stopBulkAction();
              scheduleSync();
            }}
          >
            <CheckIcon className="w-4 h-4" />
            <Trans id="PaQ3df" /* Enable */ />
          </ListActionMenuItem>
        </MenuItem>
        <MenuItem>
          <ListActionMenuItem
            data-element-id="plugins-manager-bulk-disable-menu-item"
            onClick={() => {
              const matchingPlugins = allPlugins.filter((plugin) =>
                selectedPluginIDs.has(plugin.uuid),
              );
              setEnabledPluginsMap((previousEnabledPluginsMap) => {
                const result = {
                  ...previousEnabledPluginsMap,
                };
                matchingPlugins.forEach((item) => {
                  result[item.id] = {
                    enabled: false,
                  };
                });
                return result;
              });
              stopBulkAction();
              scheduleSync();
            }}
          >
            <ProhibitedIcon className="w-4 h-4" />
            <Trans id="cO9-2L" /* Disable */ />
          </ListActionMenuItem>
        </MenuItem>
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
                <TrashIcon className="w-4 h-4" />
                <Trans id="Aqw8Kb" /* Sure? */ />
              </SureRow>
            )}
          >
            <UninstallRow>
              <TrashIcon className="w-4 h-4" />
              <Trans id="fo0VXg" /* Uninstall */ />
            </UninstallRow>
          </ConfirmationButton>
        )}
      </ScrollingMenuPanel>
    </Dropdown>
  );
}
