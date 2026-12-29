import { EnabledPluginIcons } from "./EnabledPluginIcons.tsx";
import { PluginsNavPluginMenuItem } from "./PluginsNavPluginMenuItem.tsx";
import { Menu } from "@headlessui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";
import type { Plugin } from "../../shared/types";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { PluginPresetsPanel } from "./PluginPresetsPanel.tsx";
import { PluginsMenuSearchBar } from "./PluginsMenuSearchBar.tsx";
import { PluginsMenuNotices } from "./PluginsMenuNotices.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { isTouchDevice } from "../../shared/utils/browser.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PluginPresetDialog } from "./PluginPresetDialog.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { HeaderMenuTrigger } from "../../shared/ui/buttons/HeaderMenuTrigger.tsx";
import { MenuChevronDown } from "../../shared/ui/icons/MenuChevronDown.tsx";
import { MenuEmptyNote } from "../../shared/ui/layout/MenuEmptyNote.tsx";
import { MenuScrollSection } from "../../shared/ui/layout/MenuScrollSection.tsx";
import { useEnabledPlugins } from "./useEnabledPlugins.ts";
import type { EnabledPluginsProps } from "./useEnabledPlugins.ts";

function PluginsNavMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px] absolute top-full rounded-[16px] p-2 [--anchor-gap:4px] z-50 sm:start-auto",
        props.className,
      )}
    />
  );
}

function PluginsDropdown({
  hiddenOnMobile,
  ...props
}: Omit<ComponentProps<typeof Menu>, "hiddenOnMobile"> & { hiddenOnMobile: boolean | undefined }) {
  return (
    <Menu
      as="div"
      className={`sm:relative ${hiddenOnMobile ? "hidden sm:block" : ""}`}
      {...props}
    />
  );
}

function PluginCountBadge({
  active,
  ...props
}: Omit<ComponentProps<"span">, "active"> & { active: boolean }) {
  return (
    <span
      className={`flex items-center rounded-full justify-center p-[4px] ${active ? "bg-blue-600" : "dark:bg-slate-400 bg-slate-900/50"}`}
      {...props}
    />
  );
}

export function EnabledPlugins(props: EnabledPluginsProps) {
  const { hidePluginsOnMobile, allowModifyPlugins, inactive, onOpenPluginSettings } = props;
  const {
    preset,
    setPreset,
    allPlugins,
    savePreset,
    deletePreset,
    activatePlugins,
    assignedPlugins,
    availableToolIDs,
    readyToUsePlugins,
    setEnabledPluginsOnOpen,
    enabledPluginsMap,
    searchInputRef,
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
    getTitles,
    userPluginSettings,
    setEnabledPluginsMap,
    otherPlugins,
    mcpPlugins,
    skillPlugins,
    providerPlugins,
    plugins,
    shortcuts,
    setActivatePlugins,
  } = useEnabledPlugins(props);
  const renderPluginsNavPluginMenuItem = (plugin: Plugin) => {
    const titles =
      plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ? getTitles(plugin.providerToolID) : [];
    return (
      <PluginsNavPluginMenuItem
        plugin={plugin}
        enabledPluginsMap={enabledPluginsMap}
        userPluginSettings={userPluginSettings}
        activatePlugins={activatePlugins}
        onOpenPluginSettings={onOpenPluginSettings}
        setEnabledPluginsMap={setEnabledPluginsMap}
        disabled={titles.length > 0}
        disabledReason={
          titles.length > 0
            ? i18n._("Not supported by: {0}", {
                0: titles.join(", "),
              })
            : ""
        }
        key={plugin.uuid}
      />
    );
  };

  return (
    <PluginsDropdown hiddenOnMobile={hidePluginsOnMobile}>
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
            aria-label={i18n._("Plugins and integrations")}
            variant={open ? "highlighted" : "toolbar"}
          >
            {activatePlugins && assignedPlugins?.length > 0 ? (
              <EnabledPluginIcons
                plugins={assignedPlugins}
                inactive={inactive}
                availableToolIDs={availableToolIDs}
              />
            ) : activatePlugins && readyToUsePlugins?.length > 0 ? (
              <EnabledPluginIcons
                plugins={readyToUsePlugins}
                inactive={inactive}
                availableToolIDs={availableToolIDs}
              />
            ) : (
              <>
                <PluginCountBadge active={activatePlugins}>
                  <ModularGridIcon className="w-4 h-4 text-white" />
                </PluginCountBadge>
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
              className={`w-[calc(100vw-2rem)] sm:w-[380px] sm:mx-0 ${allPlugins.length > 7 && activatePlugins && allowModifyPlugins ? "h-[calc(100vh-250px)]" : ""} ${!(allPlugins.length > 7 && activatePlugins && allowModifyPlugins) ? "h-auto" : ""}`}
            >
              <div className="flex flex-col text-slate-900 dark:text-white h-full gap-2">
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
                        <Trans id="No plugins available" />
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
              </div>
            </PluginsNavMenu>
          </PopTransition>
        </>
      )}
    </PluginsDropdown>
  );
}
