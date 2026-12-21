import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  useKeyboardShortcuts2,
  KEYBOARD_SHORTCUT_LETTERS,
} from "../SettingsPanel.jsx";
import { keyboardShortcuts, isMacOS } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { SettingsShortcutsKeySelect } from "../components/forms/SettingsShortcutsKeySelect.jsx";
export const SettingsShortcutsKeySelectView = () => {
  let [keyboardShortcuts2, setKeyboardShortcuts2] =
    useKeyboardShortcuts2(keyboardShortcuts);
  MountEffectHook(() => {
    let record = {
      ...keyboardShortcuts,
      ...keyboardShortcuts2,
    };
    Object.keys(record).length !== Object.keys(keyboardShortcuts2).length &&
      setKeyboardShortcuts2(record);
  });
  let isMacOSResult = isMacOS();
  return (
    <div>
      <div className="block md:hidden p-4 text-center text-xs text-gray-500">
        <Trans id="DVMnO1" />
      </div>
      <div className="space-y-4 my-4 hidden md:block">
        <div className="grid grid-cols-2 items-center justify-start gap-2">
          {[
            {
              label: <Trans id="s19V4z" />,
              field: "search",
              modifierKeys: isMacOSResult ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="6poLt9" />,
              field: "sidebar",
              modifierKeys: isMacOSResult ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="q2-WzE" />,
              field: "newChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="kQlJyC" />,
              field: "resetChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="6exX-8" />,
              field: "regenerate",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Blz3jW" />,
              field: "clearContext",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="VbbNWn" />,
              field: "togglePlugins",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="TZ5uLO" />,
              field: "copyLastMessage",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="z6JOyi" />,
              field: "openVoiceInput",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="EolpPL" />,
              field: "toggleTempChat",
              modifierKeys: isMacOSResult ? "⌘ + ⌥" : "Ctrl + Alt",
            },
          ].map((item) => (
            <React.Fragment key={item.field}>
              <div className="text-sm font-semibold">{item.label}</div>
              <SettingsShortcutsKeySelect
                data-element-key={item.field}
                value={keyboardShortcuts2 ? keyboardShortcuts2[item.field] : ""}
                onChange={(event) =>
                  (({ type, value }) => {
                    setKeyboardShortcuts2((previousKeyboardShortcuts2) => ({
                      ...previousKeyboardShortcuts2,
                      [type]: value,
                    }));
                  })({
                    type: item.field,
                    value: event.target.value,
                  })
                }
              >
                <option value={""}>
                  <Trans id="EdQY6l" />
                </option>
                {KEYBOARD_SHORTCUT_LETTERS.map((item2) => (
                  <option value={item2} key={item2}>
                    {item.modifierKeys}
                    {" + "}
                    {item2}
                  </option>
                ))}
              </SettingsShortcutsKeySelect>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
