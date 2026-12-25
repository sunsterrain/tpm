import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useKeyboardShortcuts } from "./appPreferences.js";
import { KEYBOARD_SHORTCUT_LETTERS } from "./settingsPanelHelpers.js";
import { keyboardShortcuts } from "./settingsDefaults.js";
import { isMacOS } from "../../shared/utils/browser.js";
import { Trans } from "@lingui/react";
import { Fragment } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { TwoColumnSetting } from "../../shared/ui/layout/TwoColumnSetting.jsx";
import {
  KeyboardShortcutsAreNotAvaiablSection,
  OpenSearchSection,
  SettingsShortcutsKeySelectFrame,
} from "./SettingsShortcutsKeySelectElements.jsx";

export const SettingsShortcutsKeySelect = () => {
  const [keyboardShortcuts2, setKeyboardShortcuts] =
    useKeyboardShortcuts(keyboardShortcuts);
  useMountEffect(() => {
    const keyboardShortcuts3 = {
      ...keyboardShortcuts,
      ...keyboardShortcuts2,
    };
    if (
      Object.keys(keyboardShortcuts3).length !==
      Object.keys(keyboardShortcuts2).length
    ) {
      setKeyboardShortcuts(keyboardShortcuts3);
    }
  });
  const isMacOSResult = isMacOS();
  return (
    <div>
      <KeyboardShortcutsAreNotAvaiablSection>
        <Trans
          id="DVMnO1" /* Keyboard shortcuts are not avaiable on mobile */
        />
      </KeyboardShortcutsAreNotAvaiablSection>
      <OpenSearchSection>
        <TwoColumnSetting>
          {[
            {
              label: <Trans id="s19V4z" /* Open Search */ />,
              field: "search",
              modifierKeys: isMacOSResult ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="6poLt9" /* Toggle Sidebar */ />,
              field: "sidebar",
              modifierKeys: isMacOSResult ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="q2-WzE" /* New Chat */ />,
              field: "newChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="kQlJyC" /* Reset Chat */ />,
              field: "resetChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="6exX-8" /* Regenerate */ />,
              field: "regenerate",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Blz3jW" /* Clear Context */ />,
              field: "clearContext",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="VbbNWn" /* Toggle Plugins */ />,
              field: "togglePlugins",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="TZ5uLO" /* Copy Last Message */ />,
              field: "copyLastMessage",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="z6JOyi" /* Open Voice Input */ />,
              field: "openVoiceInput",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="EolpPL" /* Toggle Temporary Chat */ />,
              field: "toggleTempChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
          ].map((item) => (
            <Fragment key={item.field}>
              <Stack textSize="sm" weight="semibold">
                {item.label}
              </Stack>
              <SettingsShortcutsKeySelectFrame
                data-element-id="settings-shortcuts-key-select"
                data-element-key={item.field}
                value={keyboardShortcuts2 ? keyboardShortcuts2[item.field] : ""}
                onChange={(event) => {
                  const updateShortcut = ({ type, value: shortcutKey }) => {
                    setKeyboardShortcuts((previousKeyboardShortcuts) => ({
                      ...previousKeyboardShortcuts,
                      [type]: shortcutKey,
                    }));
                  };
                  return updateShortcut({
                    type: item.field,
                    value: event.target.value,
                  });
                }}
              >
                <option value={""}>
                  <Trans id="EdQY6l" /* None */ />
                </option>
                {KEYBOARD_SHORTCUT_LETTERS.map((letter) => (
                  <option value={letter} key={letter}>
                    {item.modifierKeys}
                    {" + "}
                    {letter}
                  </option>
                ))}
              </SettingsShortcutsKeySelectFrame>
            </Fragment>
          ))}
        </TwoColumnSetting>
      </OpenSearchSection>
    </div>
  );
};
