import {
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  isMacOS,
} from "../../ChatUtilities.jsx";
import { useKeyboardShortcuts } from "../../ChatPage.jsx";
export function useShortcutRenderer() {
  const [keyboardShortcuts] = useKeyboardShortcuts(
    ChatUtilities_keyboardShortcuts,
  );
  const options2 = {
    ...ChatUtilities_keyboardShortcuts,
    ...keyboardShortcuts,
  };
  return {
    renderShortcut: (value) => {
      let text = "mod";
      if (!["search", "sidebar"].includes(value)) {
        text += "+alt";
      }
      return (text += `+${options2[value]}`)
        .replace("mod", isMacOS() ? "⌘" : "Ctrl")
        .replace("alt", isMacOS() ? "⌥" : "Alt")
        .replace("shift", isMacOS() ? "⇧" : "Shift")
        .replace("cmd", isMacOS() ? "⌘" : "Ctrl")
        .replace("option", isMacOS() ? "⌥" : "Alt")
        .replaceAll("+", "");
    },
  };
}
