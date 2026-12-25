import { PluginPresetsPanel } from "./PluginPresetsPanel.jsx";

import { PluginsMenuSearchBar } from "./PluginsMenuSearchBar.jsx";
import { PluginsMenuNotices } from "./PluginsMenuNotices.jsx";

import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.jsx";

import { isTouchDevice } from "../../shared/utils/browser.js";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PluginPresetDialog } from "./PluginPresetDialog.jsx";

import { InlineRow } from "../../shared/ui/InlineRow.jsx";

import { Column } from "../../shared/ui/Column.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { HeaderMenuTrigger } from "../../shared/ui/buttons/HeaderMenuTrigger.jsx";
import { MenuChevronDown } from "../../shared/ui/icons/MenuChevronDown.jsx";
import { MenuEmptyNote } from "../../shared/ui/layout/MenuEmptyNote.jsx";

import { MenuScrollSection } from "../../shared/ui/layout/MenuScrollSection.jsx";
import { PluginsNavMenu } from "./PluginsMenuElements.jsx";

export function PluginsMenu({
  hidePluginsOnMobile,
  preset,
  setPreset,
  allPlugins,
  savePreset,
  deletePreset,
  activatePlugins,
  assignedPlugins,
  renderPluginGroup,
  readyToUsePlugins,
  setEnabledPluginsOnOpen,
  enabledPluginsMap,
  searchInputRef,
  allowModifyPlugins,
  searchKeyword,
  setSearchKeyword,
  enabledPluginUUIDs,
  disableAllPlugins,
  startNewPreset,
  pluginPresets,
  matchingPluginPresets,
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
    <Dropdown position="fromSmall" className={hidePluginsOnMobile ? "hidden sm:block" : ""}>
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
            {activatePlugins && assignedPlugins?.length > 0 ? (
              renderPluginGroup(assignedPlugins)
            ) : activatePlugins && readyToUsePlugins?.length > 0 ? (
              renderPluginGroup(readyToUsePlugins)
            ) : (
              <>
                <InlineRow
                  rounded="full"
                  justify="center"
                  className={joinClassNames(
                    "p-[4px]",
                    activatePlugins ? "bg-blue-600" : "dark:bg-slate-400 bg-slate-900/50",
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
              fullHeightAuto={!(allPlugins.length > 7 && activatePlugins && allowModifyPlugins)}
              className="sm:mx-0"
            >
              <Column tone="strong" fullHeight gap="2">
                {activatePlugins && allowModifyPlugins ? (
                  <MenuScrollSection>
                    <PluginsMenuSearchBar
                      searchInputRef={searchInputRef}
                      searchKeyword={searchKeyword}
                      setSearchKeyword={setSearchKeyword}
                      enabledPluginUUIDs={enabledPluginUUIDs}
                      disableAllPlugins={disableAllPlugins}
                      startNewPreset={startNewPreset}
                    />
                    {allPlugins.length === 0 ? (
                      <MenuEmptyNote>
                        <Trans id="Eo6Lg5" /* No plugins available */ />
                      </MenuEmptyNote>
                    ) : null}
                    <PluginPresetsPanel
                      pluginPresets={pluginPresets}
                      matchingPluginPresets={matchingPluginPresets}
                      getPresetState={getPresetState}
                      activatePlugins={activatePlugins}
                      applyPreset={applyPreset}
                      setPreset={setPreset}
                      enabledPlugins={enabledPlugins}
                      renderPluginsNavPluginMenuItem={renderPluginsNavPluginMenuItem}
                      otherPlugins={otherPlugins}
                      mcpPlugins={mcpPlugins}
                      skillPlugins={skillPlugins}
                      providerPlugins={providerPlugins}
                      searchKeyword={searchKeyword}
                      plugins={plugins}
                    />
                  </MenuScrollSection>
                ) : null}
                <PluginsMenuNotices
                  allowModifyPlugins={allowModifyPlugins}
                  activatePlugins={activatePlugins}
                  inactive={inactive}
                  onOpenPluginSettings={onOpenPluginSettings}
                  shortcuts={shortcuts}
                  setActivatePlugins={setActivatePlugins}
                />
              </Column>
            </PluginsNavMenu>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
}
