import { PluginBulkActionsBar } from "./PluginBulkActionsBar.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Disclosure } from "@headlessui/react";
import { PluginsListItem } from "./PluginsListItem.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";

import { ListMenuItem } from "../../shared/ui/ListMenuItem.tsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.tsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.tsx";
import { PluginDisclosurePanel } from "./ui/PluginDisclosurePanel.tsx";

import { StoreEmptyNote } from "./ui/StoreEmptyNote.tsx";
import {
  NoInstalledPluginsSection,
  PluginsManagerStoreTabFrame,
  StoreColumn,
} from "./PluginsManagerStoreTabElements.tsx";
import type { Plugin } from "../../shared/types";
import type { Dispatch, MouseEvent, ReactNode, SetStateAction } from "react";

interface PluginListSectionProps {
  elementId: string;
  title: ReactNode;
  plugins: Plugin[];
  renderPlugin: (plugin: Plugin, index: number, array: Plugin[]) => ReactNode;
}

function PluginListSection({ elementId, title, plugins, renderPlugin }: PluginListSectionProps) {
  return (
    <Disclosure defaultOpen={true}>
      {({ open }) => (
        <>
          <PluginSectionToggle
            variant="list"
            data-element-id={elementId}
            title={title}
            count={plugins.length}
            open={open}
          />
          <PluginDisclosurePanel>{plugins.map(renderPlugin)}</PluginDisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}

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
  const renderPluginListItem = (plugin: Plugin) => (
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
  );

  return (
    <Column
      fullWidth
      from={selectedUUID ? "smallFlex" : undefined}
      hSm="full"
      maxWidthSm="250px"
      hidden={preSelectedPlugin || isEditMode}
      displaySm={preSelectedPlugin || isEditMode ? "hidden" : undefined}
    >
      {showPluginsStore ? (
        <StoreColumn>
          <Box tone="soft" textSize="sm" weight="medium">
            <Trans id="mZhteu" /* Store */ />
          </Box>
          {tabs!.map((tab: any) => (
            <PluginsManagerStoreTabFrame
              data-element-id="plugins-manager-store-tab"
              data-element-key={tab.id}
              variant={selectedUUID === tab.id ? "highlighted" : undefined}
              hoverFill={selectedUUID === tab.id ? undefined : "glass"}
              onClick={() => setSelectedUUID(tab.id)}
              aria-current={selectedUUID === tab.id}
              role="tab"
              key={tab.id}
            >
              {tab.icon}
              <Trans
                id="J_hVSQ"
                /* {0} */ values={{
                  0: tab.title,
                }}
              />
            </PluginsManagerStoreTabFrame>
          ))}
        </StoreColumn>
      ) : null}
      <Column my="2" gap="2" shrinkBySm="0">
        <Paragraph tone="soft" scale="sm" weight="medium">
          <Trans id="eQkgKV" /* Installed */ />
        </Paragraph>
        <Row gap="1">
          <Stack grow>
            <SearchInput
              data-element-id="plugins-manager-search-input"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder={i18n._({
                id: "YIix5Y" /* Search... */,
              })}
              type="search"
            />
          </Stack>
          <Dropdown position="relative">
            <MoreActionsTrigger data-element-id="plugins-manager-options-menu-button">
              <MenuDotsIcon />
            </MoreActionsTrigger>
            <MoreActionsPanel data-element-id="plugins-manager-options-menu" w="160px">
              <ListMenuItem
                icon={<ListLayoutIcon size="4" />}
                data-element-id="plugins-manager-bulk-mode-menu-item"
                padding="slim"
                onClick={() => setIsBulkActionMode(true)}
              >
                <Trans id="knMzjB" /* Bulk action */ />
              </ListMenuItem>
            </MoreActionsPanel>
          </Dropdown>
        </Row>
        {isBulkActionMode ? (
          <Row justify="end" gap="2">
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
          </Row>
        ) : null}
      </Column>
      <NoInstalledPluginsSection>
        {allPlugins.length === 0 ? (
          <StoreEmptyNote>
            <Trans id="u2eIHw" /* No installed plugins */ />
          </StoreEmptyNote>
        ) : filteredPlugins.length === 0 && searchText ? (
          <StoreEmptyNote>
            <Trans id="1bv7rW" /* No items found for */ />
            {' "'}
            {searchText}"
          </StoreEmptyNote>
        ) : null}
        {otherPlugins.length > 0 ? (
          <PluginListSection
            elementId="plugins-manager-plugins-section-button"
            title={<Trans id="ohUJJM" /* Plugins */ />}
            plugins={otherPlugins}
            renderPlugin={renderPluginListItem}
          />
        ) : null}
        {mcpPlugins.length > 0 ? (
          <PluginListSection
            elementId="plugins-manager-mcp-section-button"
            title={<Trans id="nA8kxD" /* MCP */ />}
            plugins={mcpPlugins}
            renderPlugin={renderPluginListItem}
          />
        ) : null}
        {skillPlugins.length > 0 ? (
          <PluginListSection
            elementId="plugins-manager-skills-section-button"
            title={<Trans id="PCSkw2" /* Skills */ />}
            plugins={skillPlugins}
            renderPlugin={renderPluginListItem}
          />
        ) : null}
        {providerPlugins.length > 0 ? (
          <PluginListSection
            elementId="plugins-manager-model-tools-section-button"
            title={<Trans id="7vG7kF" /* Model tools */ />}
            plugins={providerPlugins}
            renderPlugin={renderPluginListItem}
          />
        ) : null}
      </NoInstalledPluginsSection>
    </Column>
  );
}
