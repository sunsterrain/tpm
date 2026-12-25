import { keyboardShortcuts as ChatUtilities_keyboardShortcuts } from "../settings/settingsDefaults.js";
import { isMacOS } from "../../shared/utils/browser.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";

export function useShortcutRenderer() {
  const [keyboardShortcuts] = useKeyboardShortcuts(
    ChatUtilities_keyboardShortcuts,
  );
  const shortcuts = {
    ...ChatUtilities_keyboardShortcuts,
    ...keyboardShortcuts,
  };
  return {
    renderShortcut: (shortcutName) => {
      let text = "mod";
      if (!["search", "sidebar"].includes(shortcutName)) {
        text += "+alt";
      }
      return (text += `+${shortcuts[shortcutName]}`)
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
