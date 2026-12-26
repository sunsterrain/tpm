import { tooltip } from "../../../shared/ui/tooltip.js";
import { keyboardShortcuts as defaultKeyboardShortcuts } from "../../settings/settingsDefaults.js";
import { useKeyboardShortcut } from "../useKeyboardShortcut.js";
import { i18n } from "@lingui/core";
import { useKeyboardShortcuts } from "../../settings/appPreferences.js";

export function SearchShortcutButton({ children, className, setOpen }) {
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
    <button
      data-element-id="search-shortcut-button"
      aria-label={i18n._({
        id: "BLJI-6" /* Open chat shortcuts */,
      })}
      className={className}
      onClick={() => setOpen(true)}
      {...tooltip(
        i18n._({
          id: "AMCFfq" /* Type "/" for shortcuts... */,
        }),
      )}
    >
      {children}
    </button>
  );
}
