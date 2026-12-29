import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { MenuLockedNote } from "./ui/MenuLockedNote.tsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";

import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";

import { PlatformShortcut } from "../chat/PlatformShortcut.ts";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";

interface PluginsMenuNoticesProps {
  allowModifyPlugins: boolean;
  activatePlugins: boolean;
  inactive: boolean;
  onOpenPluginSettings: () => void;
  shortcuts: any;
  setActivatePlugins: Dispatch<SetStateAction<boolean>>;
}

export function PluginsMenuNotices({
  allowModifyPlugins,
  activatePlugins,
  inactive,
  onOpenPluginSettings,
  shortcuts,
  setActivatePlugins,
}: PluginsMenuNoticesProps) {
  return (
    <div className="flex flex-col antialiased gap-2 flex-none">
      {allowModifyPlugins ? null : (
        <MenuLockedNote>
          <Trans id="Plugins are locked for this chat" />
        </MenuLockedNote>
      )}
      {activatePlugins && inactive ? (
        <MenuLockedNote>
          <Trans id="Plugins are ignored because the selected model(s) does not support plugins." />
        </MenuLockedNote>
      ) : null}
      <MenuItem>
        <ManagePluginsRow
          data-element-id="manage-plugins-row"
          onClick={() => {
            onOpenPluginSettings();
          }}
        >
          <div className="flex items-center gap-1 truncate">
            <span className="flex items-center justify-center w-[24px] h-[24px]">
              <SettingsGearIcon className="w-5 h-5" />
            </span>
            <span className="truncate">
              <Trans id="Plugins" />
            </span>
            {allowModifyPlugins && shortcuts?.togglePlugins ? (
              <span className="ms-1 text-slate-500 dark:text-slate-400 text-xs">
                <PlatformShortcut
                  // @ts-expect-error passed by the site, not used by the shortcut
                  showBracket={true}
                >
                  {"⌘⌥" + shortcuts.togglePlugins}
                </PlatformShortcut>
              </span>
            ) : null}
          </div>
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
    </div>
  );
}

function ManagePluginsRow(props: ComponentProps<"div">) {
  return (
    <div
      className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 text-base sm:text-sm flex items-center justify-between gap-2 w-full rounded-[10px] px-2 py-1.5 cursor-pointer data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20"
      {...props}
    />
  );
}
