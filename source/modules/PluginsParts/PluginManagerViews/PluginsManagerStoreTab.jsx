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
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginsListItemView } from "../PluginsListItemView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function PluginsManagerStoreTab({
  selectedUUID,
  preSelectedPlugin,
  isEditMode,
  showPluginsStore,
  ek: ek2,
  setSelectedUUID,
  Y: Y10,
  H: H10,
  setIsBulkActionMode,
  isBulkActionMode,
  ef: ef2,
  G: G10,
  B: B10,
  allPlugins,
  setEnabledPluginsMap,
  ew: ew2,
  scheduleSync,
  z: value,
  W: W10,
  ej: ej2,
  ee: ee2,
  el,
  enabledPluginsMap,
  ec: ec2,
  userPluginSettings,
  eu: eu2,
  es: es2,
  ea: ea2,
  et: et2,
}) {
  return (
    <Stack
      layout="column"
      fullWidth
      className={joinClassNames(
        "sm:max-w-[250px] sm:h-full",
        selectedUUID ? "hidden sm:flex" : "",
        preSelectedPlugin || isEditMode ? "hidden sm:hidden" : "",
      )}
    >
      {showPluginsStore ? (
        <Stack
          borderBottom
          className="border-slate-200 dark:border-slate-800"
          pb="2"
          layout="column"
          gap="1"
        >
          <div className="dark:text-slate-400 text-sm text-slate-500 font-medium">
            <Trans id="mZhteu" />
          </div>
          {ek2.map((item) => (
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
              className={joinClassNames(
                "focus-visible:outline-slate-900 dark:focus-visible:outline-white text-slate-900 dark:text-white py-2.5",
                selectedUUID === item.id
                  ? "bg-slate-900/20 dark:bg-white/20"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/20",
              )}
              onClick={() => setSelectedUUID(item.id)}
              aria-current={selectedUUID === item.id}
              role="tab"
              key={item.id}
            >
              {item.icon}
              <Trans
                id="J_hVSQ"
                values={{
                  0: item.title,
                }}
              />
            </Button>
          ))}
        </Stack>
      ) : null}
      <Stack my="2" layout="column" gap="2" className="sm:flex-shrink-0">
        <Text as="p" tone="soft" scale="sm" weight="medium">
          <Trans id="eQkgKV" />
        </Text>
        <Stack layout="row" align="center" gap="1">
          <Stack grow>
            <SearchInput
              data-element-id="plugins-manager-search-input"
              value={Y10}
              onChange={(event) => H10(event.target.value)}
              placeholder={i18n._({
                id: "YIix5Y",
              })}
              type="search"
            />
          </Stack>
          <Menu as="div" className="relative">
            <MenuButton
              data-element-id="plugins-manager-options-menu-button"
              className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 transition-colors h-11 flex items-center justify-center aspect-square rounded-xl hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
            >
              <MoreVerticalIcon className="w-5 h-5 shrink-0" />
            </MenuButton>
            <MenuItems
              data-element-id="plugins-manager-options-menu"
              className="w-[160px] rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 focus:outline-none absolute end-0 z-20 mt-1 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]"
            >
              <MenuItem>
                <Button
                  data-element-id="plugins-manager-bulk-mode-menu-item"
                  variant="menu"
                  mutedWhenDisabled
                  rounded="lg"
                  layout="rowStart"
                  gap="2"
                  fullWidth
                  scale="base"
                  padding="slim"
                  className="disabled:hover:bg-transparent"
                  onClick={() => setIsBulkActionMode(true)}
                >
                  <ListLayoutIcon className="w-4 h-4" />
                  <Trans id="knMzjB" />
                </Button>
              </MenuItem>
            </MenuItems>
          </Menu>
        </Stack>
        {isBulkActionMode ? (
          <Stack layout="row" align="center" justify="end" gap="2">
            <LabeledCheckbox
              data-element-id="plugins-manager-select-all-checkbox"
              checked={ef2.length > 0 && G10.size === ef2.length}
              onChange={(event) => {
                event.target.checked
                  ? B10(new Set(ef2.map((item) => item.uuid)))
                  : B10(new Set());
              }}
            />
            <Menu
              as="div"
              className="relative w-full grow"
              key="bulk-action-menu"
            >
              <MenuButton
                data-element-id="plugins-manager-bulk-actions-menu-button"
                disabled={!G10.size}
                className="group focus-visible:outline-blue-600 w-full truncate rounded-xl bg-slate-100 text-slate-900 whitespace-nowrap py-2.5 p-2 gap-2 inline-flex justify-between items-center disabled:cursor-default disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 dark:bg-white/20 dark:text-white"
              >
                <Text layout="row" gap="2" px="2">
                  <Trans id="knMzjB" />
                  <span className="flex items-center justify-center px-1.5 min-w-5 group-disabled:text-neutral-200 h-5 bg-slate-900/20 dark:bg-white/20 dark:group-disabled:text-neutral-400 rounded-full text-sm">
                    <span>{G10.size}</span>
                  </span>
                </Text>
                <Text padding="0.5">
                  <ChevronDownIcon className="w-5 h-5" />
                </Text>
              </MenuButton>
              <MenuItems
                data-element-id="plugins-manager-bulk-actions-menu"
                className="dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] overflow-hidden custom-scrollbar mt-1 rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 absolute z-20 w-[220px] max-h-72 flex flex-col gap-1 focus:outline-none"
              >
                <MenuItem>
                  <Button
                    data-element-id="plugins-manager-bulk-enable-menu-item"
                    variant="menu"
                    mutedWhenDisabled
                    rounded="lg"
                    layout="rowStart"
                    gap="2"
                    fullWidth
                    scale="base"
                    padding="md"
                    className="disabled:hover:bg-transparent"
                    onClick={() => {
                      let filtered = allPlugins.filter((allPlugin) =>
                        G10.has(allPlugin.uuid),
                      );
                      setEnabledPluginsMap((previousEnabledPluginsMap) => {
                        let result = {
                          ...previousEnabledPluginsMap,
                        };
                        filtered.forEach((item) => {
                          result[item.id] = {
                            enabled: true,
                          };
                        });
                        return result;
                      });
                      ew2();
                      scheduleSync();
                    }}
                  >
                    <CheckIcon className="w-4 h-4" />
                    <Trans id="PaQ3df" />
                  </Button>
                </MenuItem>
                <MenuItem>
                  <Button
                    data-element-id="plugins-manager-bulk-disable-menu-item"
                    variant="menu"
                    mutedWhenDisabled
                    rounded="lg"
                    layout="rowStart"
                    gap="2"
                    fullWidth
                    scale="base"
                    padding="md"
                    className="disabled:hover:bg-transparent"
                    onClick={() => {
                      let filtered = allPlugins.filter((allPlugin) =>
                        G10.has(allPlugin.uuid),
                      );
                      setEnabledPluginsMap((previousEnabledPluginsMap) => {
                        let result = {
                          ...previousEnabledPluginsMap,
                        };
                        filtered.forEach((item) => {
                          result[item.id] = {
                            enabled: false,
                          };
                        });
                        return result;
                      });
                      ew2();
                      scheduleSync();
                    }}
                  >
                    <ProhibitedAndGridIcons className="w-4 h-4" />
                    <Trans id="cO9-2L" />
                  </Button>
                </MenuItem>
                {value ||
                W10 ||
                !allPlugins.some(
                  (allPlugin) =>
                    G10.has(allPlugin.uuid) &&
                    !allPlugin.internalPlugin &&
                    allPlugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
                ) ? null : (
                  <ConfirmationButton
                    data-element-id="plugins-manager-bulk-uninstall-menu-item"
                    as="div"
                    onConfirmed={ej2}
                    className="w-full"
                    confirmText={() => (
                      <Text
                        layout="row"
                        gap="2"
                        px="4"
                        py="2"
                        fullWidth
                        className="text-start rounded-lg bg-red-600 text-white cursor-pointer"
                      >
                        <TrashIcon className="w-4 h-4" />
                        <Trans id="Aqw8Kb" />
                      </Text>
                    )}
                  >
                    <Text
                      tone="danger"
                      layout="row"
                      gap="2"
                      px="4"
                      py="2"
                      fullWidth
                      className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 text-start rounded-lg cursor-pointer transition-colors"
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="fo0VXg" />
                    </Text>
                  </ConfirmationButton>
                )}
              </MenuItems>
            </Menu>
            <SidebarThemedIconButton
              data-element-id="plugins-manager-exit-bulk-mode-button"
              onClick={ew2}
              icon={CloseIcon}
              followSidebarTheme={false}
            />
          </Stack>
        ) : null}
      </Stack>
      <div className="sm:overflow-x-hidden custom-scrollbar sm:flex-1 sm:overflow-y-auto sm:min-h-0 flex flex-col gap-1">
        {allPlugins.length === 0 ? (
          <Stack
            textSize="sm"
            className="text-slate-500 dark:text-slate-400"
            padding="2"
            textAlign="center"
          >
            <Trans id="u2eIHw" />
          </Stack>
        ) : ee2.length === 0 && Y10 ? (
          <Stack
            textSize="sm"
            className="text-slate-500 dark:text-slate-400"
            padding="2"
            textAlign="center"
          >
            <Trans id="1bv7rW" />
            {' "'}
            {Y10}"
          </Stack>
        ) : null}
        {el.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <ReactJsxRuntime.Fragment>
                <DisclosureButton
                  data-element-id="plugins-manager-plugins-section-button"
                  className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  <span>
                    <Trans id="ohUJJM" />
                    {" ("}
                    {el.length})
                  </span>
                  <ChevronDownIcon
                    className={joinClassNames(
                      "w-3 h-3 transition-transform",
                      open ? "rotate-180" : "",
                    )}
                  />
                </DisclosureButton>
                <DisclosurePanel className="flex flex-col gap-1">
                  {el.map((item) => (
                    <PluginsListItemView
                      plugin={item}
                      isEditMode={isEditMode}
                      selectedUUID={selectedUUID}
                      onSelect={setSelectedUUID}
                      enabledPluginsMap={enabledPluginsMap}
                      getMCPConnectionByPluginID={ec2}
                      userPluginSettings={userPluginSettings}
                      isBulkActionMode={isBulkActionMode}
                      isSelected={G10.has(item.uuid)}
                      onToggleSelection={eu2}
                      key={item.uuid}
                    />
                  ))}
                </DisclosurePanel>
              </ReactJsxRuntime.Fragment>
            )}
          </Disclosure>
        ) : null}
        {es2.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <ReactJsxRuntime.Fragment>
                <DisclosureButton
                  data-element-id="plugins-manager-mcp-section-button"
                  className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  <span>
                    <Trans id="nA8kxD" />
                    {" ("}
                    {es2.length})
                  </span>
                  <ChevronDownIcon
                    className={joinClassNames(
                      "w-3 h-3 transition-transform",
                      open ? "rotate-180" : "",
                    )}
                  />
                </DisclosureButton>
                <DisclosurePanel className="flex flex-col gap-1">
                  {es2.map((item) => (
                    <PluginsListItemView
                      plugin={item}
                      isEditMode={isEditMode}
                      selectedUUID={selectedUUID}
                      onSelect={setSelectedUUID}
                      enabledPluginsMap={enabledPluginsMap}
                      getMCPConnectionByPluginID={ec2}
                      userPluginSettings={userPluginSettings}
                      isBulkActionMode={isBulkActionMode}
                      isSelected={G10.has(item.uuid)}
                      onToggleSelection={eu2}
                      key={item.uuid}
                    />
                  ))}
                </DisclosurePanel>
              </ReactJsxRuntime.Fragment>
            )}
          </Disclosure>
        ) : null}
        {ea2.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <ReactJsxRuntime.Fragment>
                <DisclosureButton
                  data-element-id="plugins-manager-skills-section-button"
                  className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  <span>
                    <Trans id="PCSkw2" />
                    {" ("}
                    {ea2.length})
                  </span>
                  <ChevronDownIcon
                    className={joinClassNames(
                      "w-3 h-3 transition-transform",
                      open ? "rotate-180" : "",
                    )}
                  />
                </DisclosureButton>
                <DisclosurePanel className="flex flex-col gap-1">
                  {ea2.map((item) => (
                    <PluginsListItemView
                      plugin={item}
                      isEditMode={isEditMode}
                      selectedUUID={selectedUUID}
                      onSelect={setSelectedUUID}
                      enabledPluginsMap={enabledPluginsMap}
                      getMCPConnectionByPluginID={ec2}
                      userPluginSettings={userPluginSettings}
                      isBulkActionMode={isBulkActionMode}
                      isSelected={G10.has(item.uuid)}
                      onToggleSelection={eu2}
                      key={item.uuid}
                    />
                  ))}
                </DisclosurePanel>
              </ReactJsxRuntime.Fragment>
            )}
          </Disclosure>
        ) : null}
        {et2.length > 0 ? (
          <Disclosure defaultOpen={true}>
            {({ open }) => (
              <ReactJsxRuntime.Fragment>
                <DisclosureButton
                  data-element-id="plugins-manager-model-tools-section-button"
                  className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  <span>
                    <Trans id="7vG7kF" />
                    {" ("}
                    {et2.length})
                  </span>
                  <ChevronDownIcon
                    className={joinClassNames(
                      "w-3 h-3 transition-transform",
                      open ? "rotate-180" : "",
                    )}
                  />
                </DisclosureButton>
                <DisclosurePanel className="flex flex-col gap-1">
                  {et2.map((item) => (
                    <PluginsListItemView
                      plugin={item}
                      isEditMode={isEditMode}
                      selectedUUID={selectedUUID}
                      onSelect={setSelectedUUID}
                      enabledPluginsMap={enabledPluginsMap}
                      getMCPConnectionByPluginID={ec2}
                      userPluginSettings={userPluginSettings}
                      isBulkActionMode={isBulkActionMode}
                      isSelected={G10.has(item.uuid)}
                      onToggleSelection={eu2}
                      key={item.uuid}
                    />
                  ))}
                </DisclosurePanel>
              </ReactJsxRuntime.Fragment>
            )}
          </Disclosure>
        ) : null}
      </div>
    </Stack>
  );
}
