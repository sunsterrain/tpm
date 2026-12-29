import { Menu } from "@headlessui/react";
import type { ComponentProps, MouseEvent } from "react";

import type { Plugin } from "../../shared/types";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.tsx";

import { Trans } from "@lingui/react";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.tsx";

import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.tsx";
import { ListMenuItem } from "../../shared/ui/ListMenuItem.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ProhibitedIcon } from "../../shared/icons/ProhibitedIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";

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
    <Menu as="div" className="relative grow w-full" key="bulk-action-menu">
      <BulkActionsTrigger
        data-element-id="plugins-manager-bulk-actions-menu-button"
        disabled={!selectedPluginIDs.size}
      >
        <span className="flex items-center gap-2 px-2">
          <Trans id="Bulk action" />
          <SelectionCountBadge>
            <span>{selectedPluginIDs.size}</span>
          </SelectionCountBadge>
        </span>
        <span className="p-0.5">
          <ChevronDownIcon className="w-5 h-5" />
        </span>
      </BulkActionsTrigger>
      <ScrollingMenuPanel data-element-id="plugins-manager-bulk-actions-menu" className="gap-1">
        <ListMenuItem
          icon={<CheckIcon className="w-4 h-4" />}
          data-element-id="plugins-manager-bulk-enable-menu-item"
          onClick={() => setSelectedPluginsEnabled(true)}
        >
          <Trans id="Enable" />
        </ListMenuItem>
        <ListMenuItem
          icon={<ProhibitedIcon className="w-4 h-4" />}
          data-element-id="plugins-manager-bulk-disable-menu-item"
          onClick={() => setSelectedPluginsEnabled(false)}
        >
          <Trans id="Disable" />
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
            className="w-full"
            confirmText={() => (
              <SureRow>
                <TrashIcon className="w-4 h-4" />
                <Trans id="Sure?" />
              </SureRow>
            )}
          >
            <UninstallRow>
              <TrashIcon className="w-4 h-4" />
              <Trans id="Uninstall" />
            </UninstallRow>
          </ConfirmationButton>
        )}
      </ScrollingMenuPanel>
    </Menu>
  );
}

function SureRow(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center gap-2 px-4 py-2 w-full text-white rounded-lg bg-red-600 text-start cursor-pointer"
      {...props}
    />
  );
}

function UninstallRow(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center text-red-600 dark:text-red-400 gap-2 px-4 py-2 w-full hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 rounded-lg transition-colors text-start cursor-pointer"
      {...props}
    />
  );
}
