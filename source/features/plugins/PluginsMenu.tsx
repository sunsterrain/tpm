import { Menu } from "@headlessui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type {
  ComponentProps,
  Dispatch,
  MouseEventHandler,
  ReactNode,
  RefObject,
  SetStateAction,
} from "react";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";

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

import type { Plugin } from "../../shared/types";

interface PluginsMenuProps {
  hidePluginsOnMobile: boolean | undefined;
  preset: { title: string; pluginUUIDs: string[] };
  setPreset: (
    preset: SetStateAction<{ title: string; pluginUUIDs: string[] } | null> | null,
  ) => void;
  allPlugins: Plugin[];
  savePreset: (chosenPreset: { id: string; title: string; pluginUUIDs: string[] }) => void;
  deletePreset: (previousPluginPresetID: string) => void;
  activatePlugins: boolean;
  assignedPlugins: unknown[];
  renderPluginGroup: (groupPlugins: unknown[]) => ReactNode;
  readyToUsePlugins: unknown[];
  setEnabledPluginsOnOpen: Dispatch<SetStateAction<Record<string, { enabled: boolean }>>>;
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  searchInputRef: RefObject<HTMLInputElement | null>;
  allowModifyPlugins: boolean;
  searchKeyword: string;
  setSearchKeyword: Dispatch<SetStateAction<string>>;
  enabledPluginUUIDs: string[];
  disableAllPlugins: MouseEventHandler<HTMLButtonElement>;
  startNewPreset: MouseEventHandler<HTMLButtonElement>;
  pluginPresets: Record<string, any>[];
  matchingPluginPresets: Record<string, any>[];
  getPresetState: (preset: any) => {
    members: Plugin[];
    disabledReason: string | null;
    active: boolean;
  };
  applyPreset: (preset: any) => void;
  enabledPlugins: Plugin[];
  renderPluginsNavPluginMenuItem: (plugin: Plugin, index: number, array: Plugin[]) => ReactNode;
  otherPlugins: Plugin[];
  mcpPlugins: Plugin[];
  skillPlugins: Plugin[];
  providerPlugins: Plugin[];
  plugins: Plugin[];
  inactive: boolean;
  onOpenPluginSettings: (...args: any[]) => void;
  shortcuts: any;
  setActivatePlugins: Dispatch<SetStateAction<boolean>>;
}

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
}: PluginsMenuProps) {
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
              renderPluginGroup(assignedPlugins)
            ) : activatePlugins && readyToUsePlugins?.length > 0 ? (
              renderPluginGroup(readyToUsePlugins)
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
