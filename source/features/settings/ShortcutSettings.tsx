import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useKeyboardShortcuts } from "./appPreferences.ts";
import { KEYBOARD_SHORTCUT_LETTERS } from "./settingsPanelHelpers.ts";
import { keyboardShortcuts } from "./settingsDefaults.ts";
import { isMacOS } from "../../shared/utils/browser.ts";
import { Trans } from "@lingui/react";
import { Fragment } from "react";

import { TwoColumnSetting } from "./ui/TwoColumnSetting.tsx";
import { SelectField } from "../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

function ShortcutSettingsFrame(props: FieldProps) {
  return (
    <SelectField
      variant="ringGray"
      className="rounded-md ps-3 pe-10 w-fit py-1.5 sm:leading-6 sm:text-sm min-w-[140px]"
      layout="borderless"
      {...props}
    />
  );
}

export const ShortcutSettings = () => {
  const [savedShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  useMountEffect(() => {
    const completeShortcuts = {
      ...keyboardShortcuts,
      ...savedShortcuts,
    };
    if (Object.keys(completeShortcuts).length !== Object.keys(savedShortcuts).length) {
      setKeyboardShortcuts(completeShortcuts);
    }
  });
  const isMac = isMacOS();
  return (
    <div>
      <div className="block p-4 text-xs text-center text-gray-500 md:hidden">
        <Trans id="Keyboard shortcuts are not avaiable on mobile" />
      </div>
      <div className="space-y-4 my-4 hidden md:block">
        <TwoColumnSetting>
          {[
            {
              label: <Trans id="Open Search" />,
              field: "search",
              modifierKeys: isMac ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="Toggle Sidebar" />,
              field: "sidebar",
              modifierKeys: isMac ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="New Chat" />,
              field: "newChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Reset Chat" />,
              field: "resetChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Regenerate" />,
              field: "regenerate",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Clear Context" />,
              field: "clearContext",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Toggle Plugins" />,
              field: "togglePlugins",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Copy Last Message" />,
              field: "copyLastMessage",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Open Voice Input" />,
              field: "openVoiceInput",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Toggle Temporary Chat" />,
              field: "toggleTempChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
          ].map((item) => (
            <Fragment key={item.field}>
              <div className="text-sm font-semibold">{item.label}</div>
              <ShortcutSettingsFrame
                data-element-id="settings-shortcuts-key-select"
                data-element-key={item.field}
                value={savedShortcuts ? savedShortcuts[item.field] : ""}
                onChange={(event) => {
                  const updateShortcut = ({
                    type,
                    value: shortcutKey,
                  }: {
                    type: string;
                    value: any;
                  }) => {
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
                  <Trans id="None" />
                </option>
                {KEYBOARD_SHORTCUT_LETTERS.map((letter) => (
                  <option value={letter} key={letter}>
                    {item.modifierKeys}
                    {" + "}
                    {letter}
                  </option>
                ))}
              </ShortcutSettingsFrame>
            </Fragment>
          ))}
        </TwoColumnSetting>
      </div>
    </div>
  );
};
