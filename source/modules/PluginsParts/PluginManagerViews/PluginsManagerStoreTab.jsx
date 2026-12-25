import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { ProhibitedAndGridIcons } from "../../icons/ProhibitedAndGridIcons.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { SearchInput } from "../../ui/SearchInput.jsx";
import "../../Plugins.jsx";
import { SidebarThemedIconButton } from "../../ui/SidebarIconButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem, Disclosure, DisclosurePanel } from "@headlessui/react";
import { PluginsListItem } from "../PluginsListItem.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { MenuItemButton } from "../../components/ui/MenuItemButton.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ListSectionToggle } from "../../components/blocks/ListSectionToggle.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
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
        <Column
          borderBottom
          line="slateLight"
          className="dark:border-slate-800"
          pb="2"
          gap="1"
        >
          <Box tone="soft" textSize="sm" weight="medium">
            <Trans id="mZhteu" /* Store */ />
          </Box>
          {tabs.map((item) => (
            <Button
              data-element-id="plugins-manager-store-tab"
              data-element-key={item.id}
              rounded="xl"
              weight="semibold"
              layout="row"
              gap="2"
              fullWidth
              transition="all"
              scale="sm"
              padding="narrow"
              truncate
              position="relative"
              tone="strong"
              outlineColor="slate"
              py="2.5"
              variant={selectedUUID === item.id ? "highlighted" : undefined}
              hoverFill={selectedUUID === item.id ? undefined : "glass"}
              className="dark:focus-visible:outline-white"
              onClick={() => setSelectedUUID(item.id)}
              aria-current={selectedUUID === item.id}
              role="tab"
              key={item.id}
            >
              {item.icon}
              <Trans
                id="J_hVSQ"
                /* {0} */ values={{
                  0: item.title,
                }}
              />
            </Button>
          ))}
        </Column>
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
            <MenuTrigger
              data-element-id="plugins-manager-options-menu-button"
              greyWhenDisabled="dark"
              variant="toolbar"
              layout="rowCenter"
              rounded="xl"
              transition="colors"
              box="square"
              h="11"
            >
              <MoreVerticalIcon className="w-5 h-5 shrink-0" />
            </MenuTrigger>
            <MenuPanel
              data-element-id="plugins-manager-options-menu"
              surface="popup"
              placement="end"
              rounded="xl"
              padding="2"
              offset="1"
              layer="20"
              className="w-[160px]"
            >
              <MenuItem>
                <MenuItemButton
                  data-element-id="plugins-manager-bulk-mode-menu-item"
                  mutedWhenDisabled
                  rounded="lg"
                  layout="rowStart"
                  gap="2"
                  scale="base"
                  padding="slim"
                  disabledFill="hoverClear"
                  onClick={() => setIsBulkActionMode(true)}
                >
                  <ListLayoutIcon className="w-4 h-4" />
                  <Trans id="knMzjB" /* Bulk action */ />
                </MenuItemButton>
              </MenuItem>
            </MenuPanel>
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
              <MenuTrigger
                data-element-id="plugins-manager-bulk-actions-menu-button"
                disabled={!selectedPluginIDs.size}
                greyWhenDisabled="dark"
                layout="inlineRow"
                tone="strong"
                rounded="xl"
                gap="2"
                fullWidth
                padding="iconMd"
                wrap="nowrap"
                truncate
                disabledCursor
                fill="slateMist"
                group
                outlineColor="blue"
                py="2.5"
                justify="between"
                className="dark:bg-white/20"
              >
                <InlineRow gap="2" px="2">
                  <Trans id="knMzjB" /* Bulk action */ />
                  <Text
                    layout="row"
                    fill="slateGlassStrong"
                    scale="sm"
                    rounded="full"
                    px="1.5"
                    justify="center"
                    className="min-w-5 group-disabled:text-neutral-200 h-5 dark:group-disabled:text-neutral-400"
                  >
                    <span>{selectedPluginIDs.size}</span>
                  </Text>
                </InlineRow>
                <Text padding="0.5">
                  <ChevronDownIcon className="w-5 h-5" />
                </Text>
              </MenuTrigger>
              <MenuPanel
                data-element-id="plugins-manager-bulk-actions-menu"
                surface="popup"
                layout="column"
                rounded="xl"
                padding="2"
                placement="floating"
                offset="1"
                layer="20"
                gap="1"
                scroll="hidden"
                maxHeight="list"
                className="custom-scrollbar w-[220px]"
              >
                <MenuItem>
                  <MenuItemButton
                    data-element-id="plugins-manager-bulk-enable-menu-item"
                    mutedWhenDisabled
                    rounded="lg"
                    layout="rowStart"
                    gap="2"
                    scale="base"
                    padding="md"
                    disabledFill="hoverClear"
                    onClick={() => {
                      const filtered = allPlugins.filter((allPlugin) =>
                        selectedPluginIDs.has(allPlugin.uuid),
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
                  </MenuItemButton>
                </MenuItem>
                <MenuItem>
                  <MenuItemButton
                    data-element-id="plugins-manager-bulk-disable-menu-item"
                    mutedWhenDisabled
                    rounded="lg"
                    layout="rowStart"
                    gap="2"
                    scale="base"
                    padding="md"
                    disabledFill="hoverClear"
                    onClick={() => {
                      const filtered = allPlugins.filter((allPlugin) =>
                        selectedPluginIDs.has(allPlugin.uuid),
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
                  </MenuItemButton>
                </MenuItem>
                {managed ||
                isBulkUpdating ||
                !allPlugins.some(
                  (allPlugin) =>
                    selectedPluginIDs.has(allPlugin.uuid) &&
                    !allPlugin.internalPlugin &&
                    allPlugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
                ) ? null : (
                  <ConfirmationButton
                    data-element-id="plugins-manager-bulk-uninstall-menu-item"
                    as="div"
                    onConfirmed={handleConfirmed}
                    fullWidth
                    confirmText={() => (
                      <InlineRow
                        gap="2"
                        px="4"
                        py="2"
                        fullWidth
                        tone="white"
                        rounded="lg"
                        fill="redStrong"
                        align="start"
                        cursor="pointer"
                      >
                        <TrashIcon className="w-4 h-4" />
                        <Trans id="Aqw8Kb" /* Sure? */ />
                      </InlineRow>
                    )}
                  >
                    <InlineRow
                      tone="danger"
                      gap="2"
                      px="4"
                      py="2"
                      fullWidth
                      hoverFill="glassPressed"
                      rounded="lg"
                      transition="colors"
                      align="start"
                      cursor="pointer"
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="fo0VXg" /* Uninstall */ />
                    </InlineRow>
                  </ConfirmationButton>
                )}
              </MenuPanel>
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
      <Stack
        layout="column"
        gap="1"
        scrollbar
        className="sm:overflow-x-hidden sm:flex-1 sm:overflow-y-auto sm:min-h-0"
      >
        {allPlugins.length === 0 ? (
          <Stack textSize="sm" tone="soft" padding="2" textAlign="center">
            <Trans id="u2eIHw" /* No installed plugins */ />
          </Stack>
        ) : filteredPlugins.length === 0 && searchText ? (
          <Stack textSize="sm" tone="soft" padding="2" textAlign="center">
            <Trans id="1bv7rW" /* No items found for */ />
            {' "'}
            {searchText}"
          </Stack>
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
                <DisclosurePanel className="flex flex-col gap-1">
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
                </DisclosurePanel>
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
                <DisclosurePanel className="flex flex-col gap-1">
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
                </DisclosurePanel>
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
                <DisclosurePanel className="flex flex-col gap-1">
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
                </DisclosurePanel>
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
                <DisclosurePanel className="flex flex-col gap-1">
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
                </DisclosurePanel>
              </>
            )}
          </Disclosure>
        ) : null}
      </Stack>
    </Column>
  );
}
