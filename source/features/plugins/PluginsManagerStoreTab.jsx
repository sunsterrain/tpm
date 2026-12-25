import { PluginBulkActionsBar } from "./PluginBulkActionsBar.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { SidebarThemedIconButton } from "../settings/ui/SidebarIconButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem, Disclosure } from "@headlessui/react";
import { PluginsListItem } from "./PluginsListItem.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";

import { ListActionMenuItem } from "../../shared/ui/buttons/ListActionMenuItem.jsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.jsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.jsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.jsx";
import { PluginDisclosurePanel } from "./ui/PluginDisclosurePanel.jsx";

import { StoreEmptyNote } from "./ui/StoreEmptyNote.jsx";
import {
  NoInstalledPluginsSection,
  PluginsManagerStoreTabFrame,
  StoreColumn,
} from "./PluginsManagerStoreTabElements.jsx";

function PluginListSection({ elementId, title, plugins, renderPlugin }) {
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
  filtered,
  selectedPluginIDs,
  setSelectedPluginIDs,
  allPlugins,
  setEnabledPluginsMap,
  stopBulkAction,
  scheduleSync,
  managed,
  isBulkUpdating,
  handleConfirmed,
  filteredPlugins,
  otherPlugins,
  enabledPluginsMap,
  getMCPConnectionByPluginID,
  userPluginSettings,
  handleToggleSelection,
  mcpPlugins,
  skillPlugins,
  providerPlugins,
}) {
  const renderPluginListItem = (plugin) => (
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
      className={joinClassNames(
        "sm:max-w-[250px] sm:h-full",
        preSelectedPlugin || isEditMode ? "hidden sm:hidden" : "",
      )}
    >
      {showPluginsStore ? (
        <StoreColumn>
          <Box tone="soft" textSize="sm" weight="medium">
            <Trans id="mZhteu" /* Store */ />
          </Box>
          {tabs.map((tab) => (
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
      <Column my="2" gap="2" className="sm:flex-shrink-0">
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
            <MoreActionsPanel data-element-id="plugins-manager-options-menu" className="w-[160px]">
              <MenuItem>
                <ListActionMenuItem
                  data-element-id="plugins-manager-bulk-mode-menu-item"
                  padding="slim"
                  onClick={() => setIsBulkActionMode(true)}
                >
                  <ListLayoutIcon className="w-4 h-4" />
                  <Trans id="knMzjB" /* Bulk action */ />
                </ListActionMenuItem>
              </MenuItem>
            </MoreActionsPanel>
          </Dropdown>
        </Row>
        {isBulkActionMode ? (
          <Row justify="end" gap="2">
            <LabeledCheckbox
              data-element-id="plugins-manager-select-all-checkbox"
              checked={filtered.length > 0 && selectedPluginIDs.size === filtered.length}
              onChange={(event) => {
                if (event.target.checked) {
                  setSelectedPluginIDs(new Set(filtered.map((item) => item.uuid)));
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
              handleConfirmed={handleConfirmed}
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
