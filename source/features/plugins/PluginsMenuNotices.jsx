import { Column } from "../../shared/ui/Column.jsx";
import { MenuLockedNote } from "./ui/MenuLockedNote.jsx";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { ManagePluginsRow, PluginSettingsIconSlot } from "./PluginsMenuElements.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { PlatformShortcut } from "../chat/PlatformShortcut.js";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";

export function PluginsMenuNotices({
  allowModifyPlugins,
  activatePlugins,
  inactive,
  onOpenPluginSettings,
  shortcuts,
  setActivatePlugins,
}) {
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
  );
}
