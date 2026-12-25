import {
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  isMacOS,
} from "../../ChatUtilities.jsx";
import { useKeyboardShortcuts } from "../../ChatPage.jsx";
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
