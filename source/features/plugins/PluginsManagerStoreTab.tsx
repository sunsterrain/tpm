import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { PluginBulkActionsBar } from "./PluginBulkActionsBar.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Menu, MenuItem } from "@headlessui/react";
import { PluginsListItem } from "./PluginsListItem.tsx";

import { PluginSection } from "./PluginSection.tsx";

import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.tsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.tsx";

import { StoreEmptyNote } from "./ui/StoreEmptyNote.tsx";

import type { Plugin } from "../../shared/types";
import type { Dispatch, MouseEvent, SetStateAction } from "react";
import { MenuItemButton } from "../../shared/ui/MenuItemButton.tsx";

interface PluginsManagerStoreTabProps {
  selectedUUID: string | null;
  preSelectedPlugin: boolean | undefined;
  isEditMode: boolean;
  showPluginsStore?: boolean;
  tabs: any;
  setSelectedUUID: Dispatch<SetStateAction<string | null>>;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  setIsBulkActionMode: Dispatch<SetStateAction<boolean>>;
  isBulkActionMode: boolean;
  selectablePlugins: Plugin[];
  selectedPluginIDs: Set<string>;
  setSelectedPluginIDs: Dispatch<SetStateAction<Set<string>>>;
  allPlugins: Plugin[];
  setEnabledPluginsMap: (nextStateOrUpdater: (previousEnabledPluginsMap: any) => any) => void;
  stopBulkAction: (event: MouseEvent<HTMLButtonElement> | undefined) => void;
  scheduleSync: () => void;
  managed: boolean | undefined;
  isBulkUpdating: boolean;
  deleteSelectedPlugins: () => Promise<void>;
  filteredPlugins: Plugin[];
  otherPlugins: Plugin[];
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  getMCPConnectionByPluginID: (id: string) => void;
  userPluginSettings: Record<string, any>;
  handleToggleSelection: (pluginUUID: string) => void;
  mcpPlugins: Plugin[];
  skillPlugins: Plugin[];
  providerPlugins: Plugin[];
}

export function PluginsManagerStoreTab({
  selectedUUID,
  preSelectedPlugin,
  isEditMode,
  showPluginsStore,
  tabs,
  setSelectedUUID,
  searchText,
  setSearchText,
  setIsBulkActionMode,
  isBulkActionMode,
  selectablePlugins,
  selectedPluginIDs,
  setSelectedPluginIDs,
  allPlugins,
  setEnabledPluginsMap,
  stopBulkAction,
  scheduleSync,
  managed,
  isBulkUpdating,
  deleteSelectedPlugins,
  filteredPlugins,
  otherPlugins,
  enabledPluginsMap,
  getMCPConnectionByPluginID,
  userPluginSettings,
  handleToggleSelection,
  mcpPlugins,
  skillPlugins,
  providerPlugins,
}: PluginsManagerStoreTabProps) {
  const pluginSections = [
    {
      elementId: "plugins-manager-plugins-section-button",
      title: "Plugins",
      plugins: otherPlugins,
    },
    { elementId: "plugins-manager-mcp-section-button", title: "MCP", plugins: mcpPlugins },
    { elementId: "plugins-manager-skills-section-button", title: "Skills", plugins: skillPlugins },
    {
      elementId: "plugins-manager-model-tools-section-button",
      title: "Model tools",
      plugins: providerPlugins,
    },
  ].filter((section) => section.plugins.length > 0);

  return (
    <div
      className={`flex flex-col w-full sm:h-full sm:max-w-[250px] ${selectedUUID ? "hidden sm:flex" : ""} ${preSelectedPlugin || isEditMode ? "hidden" : ""} ${preSelectedPlugin || isEditMode ? "sm:hidden" : ""}`}
    >
      {showPluginsStore ? (
        <div className="flex flex-col border-b border-slate-200 dark:border-slate-800 pb-2 gap-1">
          <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            <Trans id="Store" />
          </div>
          {tabs!.map((tab: any) => (
            <PluginsManagerStoreTabFrame
              data-element-id="plugins-manager-store-tab"
              data-element-key={tab.id}
              variant={selectedUUID === tab.id ? "highlighted" : undefined}
              className={`${selectedUUID === tab.id ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/20"}`}
              onClick={() => setSelectedUUID(tab.id)}
              aria-current={selectedUUID === tab.id}
              role="tab"
              key={tab.id}
            >
              {tab.icon}
              <Trans
                id="{0}"
                values={{
                  0: tab.title,
                }}
              />
            </PluginsManagerStoreTabFrame>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col my-2 gap-2 sm:flex-shrink-0">
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
          <Trans id="Installed" />
        </p>
        <div className="flex items-center gap-1">
          <div className="flex-1">
            <SearchInput
              data-element-id="plugins-manager-search-input"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder={i18n._("Search...")}
              type="search"
            />
          </div>
          <Menu as="div" className="relative">
            <MoreActionsTrigger data-element-id="plugins-manager-options-menu-button">
              <MenuDotsIcon />
            </MoreActionsTrigger>
            <MoreActionsPanel data-element-id="plugins-manager-options-menu" className="w-[160px]">
              <MenuItem>
                <MenuItemButton
                  className="dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-lg flex items-center justify-start gap-2 text-base px-2 py-2 disabled:hover:bg-transparent"
                  data-element-id="plugins-manager-bulk-mode-menu-item"
                  onClick={() => setIsBulkActionMode(true)}
                >
                  <ListLayoutIcon className="w-4 h-4" />
                  <Trans id="Bulk action" />
                </MenuItemButton>
              </MenuItem>
            </MoreActionsPanel>
          </Menu>
        </div>
        {isBulkActionMode ? (
          <div className="flex items-center justify-end gap-2">
            <LabeledCheckbox
              data-element-id="plugins-manager-select-all-checkbox"
              checked={
                selectablePlugins.length > 0 && selectedPluginIDs.size === selectablePlugins.length
              }
              onChange={(event) => {
                if (event.target.checked) {
                  setSelectedPluginIDs(new Set(selectablePlugins.map((item) => item.uuid)));
                } else {
                  setSelectedPluginIDs(new Set());
                }
              }}
            />
            <PluginBulkActionsBar
              key="bulk-action-menu"
              selectedPluginIDs={selectedPluginIDs}
              allPlugins={allPlugins}
              setEnabledPluginsMap={setEnabledPluginsMap}
              stopBulkAction={stopBulkAction}
              scheduleSync={scheduleSync}
              managed={managed}
              isBulkUpdating={isBulkUpdating}
              handleConfirmed={deleteSelectedPlugins}
            />
            <SidebarThemedIconButton
              data-element-id="plugins-manager-exit-bulk-mode-button"
              onClick={stopBulkAction}
              icon={CloseIcon}
              followSidebarTheme={false}
            />
          </div>
        ) : null}
      </div>
      <div className="flex flex-col gap-1 custom-scrollbar sm:overflow-x-hidden sm:flex-1 sm:overflow-y-auto sm:min-h-0">
        {allPlugins.length === 0 ? (
          <StoreEmptyNote>
            <Trans id="No installed plugins" />
          </StoreEmptyNote>
        ) : filteredPlugins.length === 0 && searchText ? (
          <StoreEmptyNote>
            <Trans id="No items found for" />
            {' "'}
            {searchText}"
          </StoreEmptyNote>
        ) : null}
        {pluginSections.map((section) => (
          <PluginSection
            variant="list"
            elementId={section.elementId}
            title={<Trans id={section.title} />}
            count={section.plugins.length}
            key={section.elementId}
          >
            {section.plugins.map((plugin) => (
              <PluginsListItem
                plugin={plugin}
                isEditMode={isEditMode}
                selectedUUID={selectedUUID}
                onSelect={setSelectedUUID}
                enabledPluginsMap={enabledPluginsMap}
                getMCPConnectionByPluginID={getMCPConnectionByPluginID}
                userPluginSettings={userPluginSettings}
                isBulkActionMode={isBulkActionMode}
                isSelected={selectedPluginIDs.has(plugin.uuid)}
                onToggleSelection={handleToggleSelection}
                key={plugin.uuid}
              />
            ))}
          </PluginSection>
        ))}
      </div>
    </div>
  );
}

function PluginsManagerStoreTabFrame(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-xl font-semibold flex items-center gap-2 w-full transition-all text-sm px-3 truncate relative text-slate-900 dark:text-white focus-visible:outline-slate-900 py-2.5 dark:focus-visible:outline-white",
        props.className,
      )}
    />
  );
}
