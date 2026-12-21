import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import {
  useKeyboardShortcuts2,
  KEYBOARD_SHORTCUT_LETTERS,
} from "../SettingsPanel.jsx";
import { keyboardShortcuts, isMacOS } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
export const SettingsShortcutsKeySelectView = () => {
  let [keyboardShortcuts2, setKeyboardShortcuts2] =
    useKeyboardShortcuts2(keyboardShortcuts);
  MountEffectHook(() => {
    let t = {
      ...keyboardShortcuts,
      ...keyboardShortcuts2,
    };
    Object.keys(t).length !== Object.keys(keyboardShortcuts2).length &&
      setKeyboardShortcuts2(t);
  });
  let l = isMacOS();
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
              modifierKeys: l ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="6poLt9" />,
              field: "sidebar",
              modifierKeys: l ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="q2-WzE" />,
              field: "newChat",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="kQlJyC" />,
              field: "resetChat",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="6exX-8" />,
              field: "regenerate",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Blz3jW" />,
              field: "clearContext",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="VbbNWn" />,
              field: "togglePlugins",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="TZ5uLO" />,
              field: "copyLastMessage",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="z6JOyi" />,
              field: "openVoiceInput",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="EolpPL" />,
              field: "toggleTempChat",
              modifierKeys: l ? "⌘ + ⌥" : "Ctrl + Alt",
            },
          ].map((l) => (
            <React.Fragment key={l.field}>
              <div className="text-sm font-semibold">{l.label}</div>
              <select
                data-element-id="settings-shortcuts-key-select"
                data-element-key={l.field}
                className="block w-fit min-w-[140px] rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
                value={keyboardShortcuts2 ? keyboardShortcuts2[l.field] : ""}
                onChange={(e) =>
                  (({ type, value }) => {
                    setKeyboardShortcuts2((s) => ({
                      ...s,
                      [type]: value,
                    }));
                  })({
                    type: l.field,
                    value: e.target.value,
                  })
                }
              >
                <option value={""}>
                  <Trans id="EdQY6l" />
                </option>
                {KEYBOARD_SHORTCUT_LETTERS.map((e) => (
                  <option value={e} key={e}>
                    {l.modifierKeys}
                    {" + "}
                    {e}
                  </option>
                ))}
              </select>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
