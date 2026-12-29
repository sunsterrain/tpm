import { keyboardShortcuts as defaultKeyboardShortcuts } from "../settings/settingsDefaults.ts";
import { isMacOS } from "../../shared/utils/browser.ts";
import { useKeyboardShortcuts } from "../settings/appPreferences.ts";

export function useShortcutRenderer() {
  const [keyboardShortcuts] = useKeyboardShortcuts(defaultKeyboardShortcuts);
  const shortcuts: Record<string, string> = {
    ...defaultKeyboardShortcuts,
    ...keyboardShortcuts,
  };
  return {
    renderShortcut: (shortcutName: string) => {
      let modifierKey = "mod";
      if (!["search", "sidebar"].includes(shortcutName)) {
        modifierKey += "+alt";
      }
      modifierKey += `+${shortcuts[shortcutName]}`;
      return modifierKey
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
