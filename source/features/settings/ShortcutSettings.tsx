import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useKeyboardShortcuts } from "./appPreferences.ts";
import { KEYBOARD_SHORTCUT_LETTERS } from "./settingsPanelHelpers.ts";
import { keyboardShortcuts } from "./settingsDefaults.ts";
import { isMacOS } from "../../shared/utils/browser.ts";
import { Trans } from "@lingui/react";
import { Fragment } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { TwoColumnSetting } from "./ui/TwoColumnSetting.tsx";
import { SelectField } from "../../shared/ui/SelectField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ShortcutsUnavailableNote(props: StackProps) {
  return (
    <Stack
      layout="block"
      padding="4"
      textSize="xs"
      textAlign="center"
      tone="captionGray"
      className="md:hidden"
      {...props}
    />
  );
}

function OpenSearchSection(props: StackProps) {
  return <Stack space="4" my="4" hidden className="md:block" {...props} />;
}

function ShortcutSettingsFrame(props: FieldProps) {
  return (
    <SelectField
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
      <ShortcutsUnavailableNote>
        <Trans id="DVMnO1" /* Keyboard shortcuts are not avaiable on mobile */ />
      </ShortcutsUnavailableNote>
      <OpenSearchSection>
        <TwoColumnSetting>
          {[
            {
              label: <Trans id="s19V4z" /* Open Search */ />,
              field: "search",
              modifierKeys: isMac ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="6poLt9" /* Toggle Sidebar */ />,
              field: "sidebar",
              modifierKeys: isMac ? "⌘" : "Ctrl",
            },
            {
              label: <Trans id="q2-WzE" /* New Chat */ />,
              field: "newChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="kQlJyC" /* Reset Chat */ />,
              field: "resetChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="6exX-8" /* Regenerate */ />,
              field: "regenerate",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="Blz3jW" /* Clear Context */ />,
              field: "clearContext",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="VbbNWn" /* Toggle Plugins */ />,
              field: "togglePlugins",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="TZ5uLO" /* Copy Last Message */ />,
              field: "copyLastMessage",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="z6JOyi" /* Open Voice Input */ />,
              field: "openVoiceInput",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
            {
              label: <Trans id="EolpPL" /* Toggle Temporary Chat */ />,
              field: "toggleTempChat",
              modifierKeys: isMac ? "⌘ + ⌥" : "Ctrl + Alt",
            },
          ].map((item) => (
            <Fragment key={item.field}>
              <Stack textSize="sm" weight="semibold">
                {item.label}
              </Stack>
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
                  <Trans id="EdQY6l" /* None */ />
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
      </OpenSearchSection>
    </div>
  );
};
