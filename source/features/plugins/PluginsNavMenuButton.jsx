import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.jsx";
import { PanelLayoutIcon } from "../../shared/icons/PanelLayoutIcon.jsx";
import { PlatformShortcut } from "../chat/PlatformShortcut.js";
import { isTouchDevice } from "../../shared/utils/browser.js";
import { MenuItem, Disclosure, DisclosurePanel } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PluginPresetDialog } from "./PluginPresetDialog.jsx";
import { PluginPresetMenuItem } from "./PluginPresetMenuItem.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { MenuSectionToggle } from "../../shared/ui/blocks/MenuSectionToggle.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { HeaderMenuTrigger } from "../../shared/ui/buttons/HeaderMenuTrigger.jsx";
import { MenuChevronDown } from "../../shared/ui/icons/MenuChevronDown.jsx";
import { MenuEmptyNote } from "../../shared/ui/layout/MenuEmptyNote.jsx";
import { MenuLockedNote } from "../../shared/ui/layout/MenuLockedNote.jsx";
import { MenuScrollSection } from "../../shared/ui/layout/MenuScrollSection.jsx";
import {
  DisableAllPluginsButton,
  ManagePluginsRow,
  NewPluginPresetButton,
  PluginSettingsIconSlot,
  PluginsNavMenu,
} from "./PluginsNavMenuButtonElements.jsx";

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
          <HeaderMenuTrigger
            data-element-id="plugins-nav-menu-button"
            aria-label={i18n._({
              id: "QyQQ0D" /* Plugins and integrations */,
            })}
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
            <MenuChevronDown />
          </HeaderMenuTrigger>
          <PopTransition
            beforeEnter={() => setEnabledPluginsOnOpen(enabledPluginsMap)}
            afterEnter={() => {
              if (open && searchInputRef.current && !isTouchDevice()) {
                searchInputRef.current.focus();
              }
            }}
          >
            <PluginsNavMenu
              data-element-id="plugins-nav-menu"
              modal={false}
              anchor="top start"
              width="dialog"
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
                  <MenuScrollSection>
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
                      <DisableAllPluginsButton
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
                        onClick={disableAllPlugins}
                      >
                        <CircleLineIcon className="w-5 h-5" />
                      </DisableAllPluginsButton>
                      <NewPluginPresetButton
                        type="button"
                        data-element-id="new-plugin-preset-button"
                        aria-label={i18n._({
                          id: "dMVx8s" /* New preset */,
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "dMVx8s" /* New preset */,
                        })}
                        onClick={handleGlobal}
                      >
                        <PanelLayoutIcon className="w-5 h-5" />
                      </NewPluginPresetButton>
                    </Row>
                    {allPlugins.length === 0 ? (
                      <MenuEmptyNote>
                        <Trans id="Eo6Lg5" /* No plugins available */ />
                      </MenuEmptyNote>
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
                        <MenuEmptyNote py="4">
                          <Trans
                            id="a7C1a-"
                            /* No plugins found for "{searchKeyword}" */ values={{
                              searchKeyword,
                            }}
                          />
                        </MenuEmptyNote>
                      ) : null}
                    </Stack>
                  </MenuScrollSection>
                ) : null}
                <Column antialiased gap="2" fixedSize>
                  {allowModifyPlugins ? null : (
                    <MenuLockedNote>
                      <Trans
                        id="bPwU1X" /* Plugins are locked for this chat */
                      />
                    </MenuLockedNote>
                  )}
                  {activatePlugins && inactive ? (
                    <MenuLockedNote>
                      <Trans
                        id="-f7Oe7" /* Plugins are ignored because the selected model(s) does not support plugins. */
                      />
                    </MenuLockedNote>
                  ) : null}
                  <MenuItem>
                    <ManagePluginsRow
                      data-element-id="manage-plugins-row"
                      onClick={() => {
                        onOpenPluginSettings();
                      }}
                    >
                      <Row gap="1" truncate>
                        <PluginSettingsIconSlot>
                          <SettingsGearIcon className="w-5 h-5" />
                        </PluginSettingsIconSlot>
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
                    </ManagePluginsRow>
                  </MenuItem>
                </Column>
              </Column>
            </PluginsNavMenu>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
}
