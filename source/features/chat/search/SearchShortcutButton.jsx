import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { keyboardShortcuts as defaultKeyboardShortcuts } from "../../settings/settingsDefaults.ts";
import { useKeyboardShortcut } from "../useKeyboardShortcut.ts";
import { i18n } from "@lingui/core";
import { useKeyboardShortcuts } from "../../settings/appPreferences.ts";

export function SearchShortcutButton({ children, setOpen }) {
  const [keyboardShortcuts] = useKeyboardShortcuts(defaultKeyboardShortcuts);
  useKeyboardShortcut(
    `mod+${keyboardShortcuts.search}`,
    () => {
      setOpen(true);
    },
    {
      enabled: !!keyboardShortcuts.search,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  return (
    <ComposerIconButton
      data-element-id="search-shortcut-button"
      aria-label={i18n._({
        id: "BLJI-6" /* Open chat shortcuts */,
      })}
      onClick={() => setOpen(true)}
      {...tooltip(
        i18n._({
          id: "AMCFfq" /* Type "/" for shortcuts... */,
        }),
      )}
    >
      {children}
    </ComposerIconButton>
  );
}
