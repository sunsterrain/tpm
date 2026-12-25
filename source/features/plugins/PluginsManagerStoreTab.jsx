import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { ProhibitedAndGridIcons } from "../../shared/icons/ProhibitedAndGridIcons.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { SidebarThemedIconButton } from "../../shared/ui/SidebarIconButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem, Disclosure } from "@headlessui/react";
import { PluginsListItem } from "./PluginsListItem.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ListSectionToggle } from "../../shared/ui/blocks/ListSectionToggle.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { BulkActionsTrigger } from "../../shared/ui/buttons/BulkActionsTrigger.jsx";
import { ListActionMenuItem } from "../../shared/ui/buttons/ListActionMenuItem.jsx";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.jsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.jsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.jsx";
import { PluginDisclosurePanel } from "../../shared/ui/layout/PluginDisclosurePanel.jsx";
import { ScrollingMenuPanel } from "../../shared/ui/menus/ScrollingMenuPanel.jsx";
import { SelectionCountBadge } from "../../shared/ui/text/SelectionCountBadge.jsx";
import { StoreEmptyNote } from "../../shared/ui/layout/StoreEmptyNote.jsx";
import {
  NoInstalledPluginsSection,
  PluginsManagerStoreTabFrame,
  StoreColumn,
  SureRow,
  UninstallRow,
} from "./PluginsManagerStoreTabElements.jsx";

export function PluginsManagerStoreTab({
  selectedUUID,
  preSelectedPlugin,
  isEditMode,
  showPluginsStore,
  tabs,
  setSelectedUUID,
  searchText,
  setText,
  setIsBulkActionMode,
  isBulkActionMode,
  filtered,
  selectedPluginIDs,
  setState,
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
              onChange={(event) => setText(event.target.value)}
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
            <MoreActionsPanel
              data-element-id="plugins-manager-options-menu"
              className="w-[160px]"
            >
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
              checked={
                filtered.length > 0 &&
                selectedPluginIDs.size === filtered.length
              }
              onChange={(event) => {
                if (event.target.checked) {
                  setState(new Set(filtered.map((item) => item.uuid)));
                } else {
                  setState(new Set());
                }
              }}
            />
            <Dropdown
              position="relative"
              grow="fill"
              fullWidth
              key="bulk-action-menu"
            >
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
              <ScrollingMenuPanel
                data-element-id="plugins-manager-bulk-actions-menu"
                gap="1"
              >
                <MenuItem>
                  <ListActionMenuItem
                    data-element-id="plugins-manager-bulk-enable-menu-item"
                    onClick={() => {
                      const filtered = allPlugins.filter((plugin) =>
                        selectedPluginIDs.has(plugin.uuid),
                      );
                      setEnabledPluginsMap((previousEnabledPluginsMap) => {
                        const result = {
                          ...previousEnabledPluginsMap,
                        };
                        filtered.forEach((item) => {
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
                      const filtered = allPlugins.filter((plugin) =>
                        selectedPluginIDs.has(plugin.uuid),
                      );
                      setEnabledPluginsMap((previousEnabledPluginsMap) => {
                        const result = {
                          ...previousEnabledPluginsMap,
                        };
                        filtered.forEach((item) => {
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
                    <ProhibitedAndGridIcons className="w-4 h-4" />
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
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <>
                <ListSectionToggle
                  data-element-id="plugins-manager-plugins-section-button"
                  title={<Trans id="ohUJJM" /* Plugins */ />}
                  count={otherPlugins.length}
                  open={open}
                />
                <PluginDisclosurePanel>
                  {otherPlugins.map((plugin) => (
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
                </PluginDisclosurePanel>
              </>
            )}
          </Disclosure>
        ) : null}
        {mcpPlugins.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <>
                <ListSectionToggle
                  data-element-id="plugins-manager-mcp-section-button"
                  title={<Trans id="nA8kxD" /* MCP */ />}
                  count={mcpPlugins.length}
                  open={open}
                />
                <PluginDisclosurePanel>
                  {mcpPlugins.map((plugin) => (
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
                </PluginDisclosurePanel>
              </>
            )}
          </Disclosure>
        ) : null}
        {skillPlugins.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <>
                <ListSectionToggle
                  data-element-id="plugins-manager-skills-section-button"
                  title={<Trans id="PCSkw2" /* Skills */ />}
                  count={skillPlugins.length}
                  open={open}
                />
                <PluginDisclosurePanel>
                  {skillPlugins.map((plugin) => (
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
                </PluginDisclosurePanel>
              </>
            )}
          </Disclosure>
        ) : null}
        {providerPlugins.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <>
                <ListSectionToggle
                  data-element-id="plugins-manager-model-tools-section-button"
                  title={<Trans id="7vG7kF" /* Model tools */ />}
                  count={providerPlugins.length}
                  open={open}
                />
                <PluginDisclosurePanel>
                  {providerPlugins.map((plugin) => (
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
                </PluginDisclosurePanel>
              </>
            )}
          </Disclosure>
        ) : null}
      </NoInstalledPluginsSection>
    </Column>
  );
}
