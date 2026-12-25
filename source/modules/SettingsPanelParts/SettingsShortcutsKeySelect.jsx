import { useMountEffect } from "../ui/MountEffectHook.jsx";
import {
  useKeyboardShortcuts2,
  KEYBOARD_SHORTCUT_LETTERS,
} from "../SettingsPanel.jsx";
import { keyboardShortcuts, isMacOS } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Fragment } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
export const SettingsShortcutsKeySelect = () => {
  const [keyboardShortcuts2, setKeyboardShortcuts] =
    useKeyboardShortcuts2(keyboardShortcuts);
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
      <Stack
        layout="block"
        padding="4"
        textSize="xs"
        textAlign="center"
        tone="captionGray"
        className="md:hidden"
      >
        <Trans
          id="DVMnO1" /* Keyboard shortcuts are not avaiable on mobile */
        />
      </Stack>
      <Stack space="4" my="4" hidden className="md:block">
        <ResponsiveGrid columns={2} gap={2} align="center" justify="start">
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
              <SelectField
                data-element-id="settings-shortcuts-key-select"
                data-element-key={item.field}
                variant="ringGray"
                rounded="md"
                layout="borderless"
                ps="3"
                pe="10"
                w="fit"
                py="1.5"
                leading="sm6"
                scaleSm="sm"
                className="min-w-[140px]"
                value={keyboardShortcuts2 ? keyboardShortcuts2[item.field] : ""}
                onChange={(event) =>
                  (({ type, value: shortcutKey }) => {
                    setKeyboardShortcuts((previousKeyboardShortcuts) => ({
                      ...previousKeyboardShortcuts,
                      [type]: shortcutKey,
                    }));
                  })({
                    type: item.field,
                    value: event.target.value,
                  })
                }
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
              </SelectField>
            </Fragment>
          ))}
        </ResponsiveGrid>
      </Stack>
    </div>
  );
};
