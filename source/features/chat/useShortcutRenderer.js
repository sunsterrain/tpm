import { keyboardShortcuts as defaultKeyboardShortcuts } from "../settings/settingsDefaults.js";
import { isMacOS } from "../../shared/utils/browser.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";

export function useShortcutRenderer() {
  const [keyboardShortcuts] = useKeyboardShortcuts(defaultKeyboardShortcuts);
  const shortcuts = {
    ...defaultKeyboardShortcuts,
    ...keyboardShortcuts,
  };
  return {
    renderShortcut: (shortcutName) => {
      let text = "mod";
      if (!["search", "sidebar"].includes(shortcutName)) {
        text += "+alt";
      }
      text += `+${shortcuts[shortcutName]}`;
      return text
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
