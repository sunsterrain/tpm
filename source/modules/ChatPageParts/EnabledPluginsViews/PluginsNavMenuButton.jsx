import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { SettingsGearIcon } from "../../icons/SettingsGearIcon.jsx";
import { SearchInput } from "../../ui/SearchInput.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ModularGridIcon } from "../../icons/ModularGridIcon.jsx";
import {
  CircleLineIcon,
  PanelLayoutIcon,
  PlatformShortcut,
} from "../../ChatPage.jsx";
import { isTouchDevice } from "../../ChatUtilities.jsx";
import { MenuItem, Disclosure, DisclosurePanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import "@heroicons/react/24/outline";
import { PluginPresetDialog } from "../PluginPresetDialog.jsx";
import { PluginPresetMenuItem } from "../PluginPresetMenuItem.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { MenuSectionToggle } from "../../components/blocks/MenuSectionToggle.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../../components/ui/PopTransition.jsx";
export function PluginsNavMenuButton({
  hidePluginsOnMobile,
  preset,
  setPreset,
  allPlugins,
  savePreset,
  deletePreset,
  activatePlugins,
  filtered,
  renderPluginGroup,
  readyToUsePlugins,
  setEnabledPluginsOnOpen,
  enabledPluginsMap,
  y: searchInputRef,
  allowModifyPlugins,
  searchKeyword,
  setText,
  enabledPluginUUIDs,
  disableAllPlugins,
  handleGlobal,
  pluginPresets,
  getPluginPresets,
  getPresetState,
  applyPreset,
  enabledPlugins,
  renderPluginsNavPluginMenuItem,
  otherPlugins,
  mcpPlugins,
  skillPlugins,
  providerPlugins,
  plugins,
  inactive,
  onOpenPluginSettings,
  shortcuts,
  setActivatePlugins,
}) {
  return (
    <Dropdown
      position="fromSmall"
      className={hidePluginsOnMobile ? "hidden sm:block" : ""}
    >
      {({ open }) => (
        <>
          <PluginPresetDialog
            preset={preset}
            onClose={() => setPreset(null)}
            allPlugins={allPlugins}
            onSave={savePreset}
            onDelete={deletePreset}
          />
          <MenuTrigger
            data-element-id="plugins-nav-menu-button"
            aria-label={i18n._({
              id: "QyQQ0D" /* Plugins and integrations */,
            })}
            layout="inlineCenter"
            mutedWhenDisabled
            slateOutline
            rounded="lg"
            transition="colors"
            padding="iconMd"
            cursor="default"
            outlineOffset
            gapX="1.5"
            variant={open ? "highlighted" : "toolbar"}
          >
            {activatePlugins && filtered?.length > 0 ? (
              renderPluginGroup(filtered)
            ) : activatePlugins && readyToUsePlugins?.length > 0 ? (
              renderPluginGroup(readyToUsePlugins)
            ) : (
              <>
                <InlineRow
                  rounded="full"
                  justify="center"
                  className={joinClassNames(
                    "p-[4px]",
                    activatePlugins
                      ? "bg-blue-600"
                      : "dark:bg-slate-400 bg-slate-900/50",
                  )}
                >
                  <ModularGridIcon className="text-white h-4 w-4" />
                </InlineRow>
              </>
            )}
            <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
          </MenuTrigger>
          <PopTransition
            beforeEnter={() => setEnabledPluginsOnOpen(enabledPluginsMap)}
            afterEnter={() => {
              if (open && searchInputRef.current && !isTouchDevice()) {
                searchInputRef.current.focus();
              }
            }}
          >
            <MenuPanel
              data-element-id="plugins-nav-menu"
              modal={false}
              anchor="top start"
              surface="popup"
              maxHeight="tall"
              placement="below"
              width="dialog"
              rounded="panel"
              padding="2"
              anchorGap="4"
              layer="50"
              startFromSmall
              height={
                allPlugins.length > 7 && activatePlugins && allowModifyPlugins
                  ? "modelList"
                  : undefined
              }
              fullHeightAuto={
                !(
                  allPlugins.length > 7 &&
                  activatePlugins &&
                  allowModifyPlugins
                )
              }
              className="sm:mx-0"
            >
              <Column tone="strong" fullHeight gap="2">
                {activatePlugins && allowModifyPlugins ? (
                  <Column pb="2" borderBottom line="slate" grow minHeightZero>
                    <Row fixedSize mb="2" gap="1">
                      <Stack grow minZero>
                        <SearchInput
                          data-element-id="plugins-nav-search-input"
                          ref={searchInputRef}
                          value={searchKeyword}
                          onKeyDown={(event) => {
                            if (event.key === " ") {
                              event.stopPropagation();
                            }
                          }}
                          onChange={(event) => {
                            setText(event.target.value);
                          }}
                          placeholder={i18n._({
                            id: "A1taO8" /* Search */,
                          })}
                          autoComplete="off"
                          type="search"
                        />
                      </Stack>
                      <Button
                        type="button"
                        data-element-id="disable-all-plugins-button"
                        aria-label={i18n._({
                          id: "B4j_x4" /* Disable all plugins */,
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "B4j_x4" /* Disable all plugins */,
                        })}
                        disabled={enabledPluginUUIDs.length === 0}
                        variant="faint"
                        layout="rowCenter"
                        box="9"
                        rounded="lg"
                        disabledCursor
                        fixedSize
                        disabledFill="hoverClear"
                        className="disabled:opacity-40 disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400"
                        onClick={disableAllPlugins}
                      >
                        <CircleLineIcon className="w-5 h-5" />
                      </Button>
                      <Button
                        type="button"
                        data-element-id="new-plugin-preset-button"
                        aria-label={i18n._({
                          id: "dMVx8s" /* New preset */,
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "dMVx8s" /* New preset */,
                        })}
                        variant="faint"
                        layout="rowCenter"
                        box="9"
                        rounded="lg"
                        fixedSize
                        onClick={handleGlobal}
                      >
                        <PanelLayoutIcon className="w-5 h-5" />
                      </Button>
                    </Row>
                    {allPlugins.length === 0 ? (
                      <Stack
                        textSize="sm"
                        textAlign="center"
                        tone="body"
                        py="2"
                      >
                        <Trans id="Eo6Lg5" /* No plugins available */ />
                      </Stack>
                    ) : null}
                    <Stack overflow="yAuto" scrollbar grow>
                      {pluginPresets.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-presets-section-button"
                                title={<Trans id="_TEOcd" /* Presets */ />}
                                count={getPluginPresets.length}
                                open={open}
                              />
                              <DisclosurePanel role="group">
                                {getPluginPresets.map((preset) => {
                                  const { members, active, disabledReason } =
                                    getPresetState(preset);
                                  return (
                                    <PluginPresetMenuItem
                                      preset={preset}
                                      members={members}
                                      active={active}
                                      disabled={
                                        !activatePlugins || !!disabledReason
                                      }
                                      disabledReason={disabledReason}
                                      onApply={applyPreset}
                                      onEdit={setPreset}
                                      key={preset.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {enabledPlugins.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-enabled-section-button"
                                title={<Trans id="RxzN1M" /* Enabled */ />}
                                count={enabledPlugins.length}
                                open={open}
                              />
                              <DisclosurePanel>
                                {enabledPlugins.map(
                                  renderPluginsNavPluginMenuItem,
                                )}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {otherPlugins.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-plugins-section-button"
                                title={<Trans id="ohUJJM" /* Plugins */ />}
                                count={otherPlugins.length}
                                open={open}
                              />
                              <DisclosurePanel>
                                {otherPlugins.map(
                                  renderPluginsNavPluginMenuItem,
                                )}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {mcpPlugins.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-mcp-section-button"
                                title={<Trans id="nA8kxD" /* MCP */ />}
                                count={mcpPlugins.length}
                                open={open}
                              />
                              <DisclosurePanel>
                                {mcpPlugins.map(renderPluginsNavPluginMenuItem)}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {skillPlugins.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-skills-section-button"
                                title={<Trans id="PCSkw2" /* Skills */ />}
                                count={skillPlugins.length}
                                open={open}
                              />
                              <DisclosurePanel>
                                {skillPlugins.map(
                                  renderPluginsNavPluginMenuItem,
                                )}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {providerPlugins.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open }) => (
                            <>
                              <MenuSectionToggle
                                data-element-id="plugins-nav-model-tools-section-button"
                                title={<Trans id="7vG7kF" /* Model tools */ />}
                                count={providerPlugins.length}
                                open={open}
                              />
                              <DisclosurePanel>
                                {providerPlugins.map(
                                  renderPluginsNavPluginMenuItem,
                                )}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                      ) : null}
                      {searchKeyword &&
                      plugins.length === 0 &&
                      getPluginPresets.length === 0 ? (
                        <Stack
                          textSize="sm"
                          textAlign="center"
                          tone="body"
                          py="4"
                        >
                          <Trans
                            id="a7C1a-"
                            /* No plugins found for "{searchKeyword}" */ values={{
                              searchKeyword,
                            }}
                          />
                        </Stack>
                      ) : null}
                    </Stack>
                  </Column>
                ) : null}
                <Column antialiased gap="2" fixedSize>
                  {allowModifyPlugins ? null : (
                    <Stack
                      padding="2"
                      textSize="sm"
                      weight="semibold"
                      className="text-gray-600 dark:text-slate-400"
                    >
                      <Trans
                        id="bPwU1X" /* Plugins are locked for this chat */
                      />
                    </Stack>
                  )}
                  {activatePlugins && inactive ? (
                    <Stack
                      padding="2"
                      textSize="sm"
                      weight="semibold"
                      className="text-gray-600 dark:text-slate-400"
                    >
                      <Trans
                        id="-f7Oe7" /* Plugins are ignored because the selected model(s) does not support plugins. */
                      />
                    </Stack>
                  ) : null}
                  <MenuItem>
                    <Stack
                      data-element-id="manage-plugins-row"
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
                      onClick={() => {
                        onOpenPluginSettings();
                      }}
                    >
                      <Row gap="1" truncate>
                        <Text
                          layout="row"
                          justify="center"
                          className="w-[24px] h-[24px]"
                        >
                          <SettingsGearIcon className="w-5 h-5" />
                        </Text>
                        <Text truncate>
                          <Trans id="ohUJJM" /* Plugins */ />
                        </Text>
                        {allowModifyPlugins && shortcuts?.togglePlugins ? (
                          <Text ms="1" tone="soft" scale="xs">
                            <PlatformShortcut showBracket={true}>
                              {"⌘⌥" + shortcuts.togglePlugins}
                            </PlatformShortcut>
                          </Text>
                        ) : null}
                      </Row>
                      {allowModifyPlugins ? (
                        <span
                          data-element-id="plugins-nav-activate-panel"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <ConfigurableToggleSwitch
                            data-element-id="plugins-nav-activate-toggle"
                            enabled={activatePlugins}
                            setEnabled={setActivatePlugins}
                          />
                        </span>
                      ) : null}
                    </Stack>
                  </MenuItem>
                </Column>
              </Column>
            </MenuPanel>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
}
