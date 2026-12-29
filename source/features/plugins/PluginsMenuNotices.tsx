import { Column } from "../../shared/ui/Column.tsx";
import { MenuLockedNote } from "./ui/MenuLockedNote.tsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { ManagePluginsRow, PluginSettingsIconSlot } from "./PluginsMenuElements.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { PlatformShortcut } from "../chat/PlatformShortcut.ts";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import type { Dispatch, SetStateAction } from "react";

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
    <Column antialiased gap="2" fixedSize>
      {allowModifyPlugins ? null : (
        <MenuLockedNote>
          <Trans id="bPwU1X" /* Plugins are locked for this chat */ />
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
              <SettingsGearIcon size="5" />
            </PluginSettingsIconSlot>
            <Text truncate>
              <Trans id="ohUJJM" /* Plugins */ />
            </Text>
            {allowModifyPlugins && shortcuts?.togglePlugins ? (
              <Text ms="1" tone="soft" scale="xs">
                <PlatformShortcut
                  // @ts-expect-error passed by the site, not used by the shortcut
                  showBracket={true}
                >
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
  );
}
