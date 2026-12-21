import { keyboardShortcuts as ChatUtilities_keyboardShortcuts } from "../../ChatUtilities.jsx";
import { useKeyboardShortcut } from "../useKeyboardShortcut.jsx";
import { i18n } from "@lingui/core";
import { useKeyboardShortcuts3 } from "../../ChatPage.jsx";
export function SearchShortcutButtonView({ children, className, setOpen }) {
  let [keyboardShortcuts3] = useKeyboardShortcuts3(
    ChatUtilities_keyboardShortcuts,
  );
  useKeyboardShortcut(
    `mod+${keyboardShortcuts3.search}`,
    () => {
      setOpen(true);
    },
    {
      enabled: !!keyboardShortcuts3.search,
      enableOnFormTags: true,
      preventDefault: true,
    },
  );
  return (
    <button
      data-element-id="search-shortcut-button"
      aria-label={i18n._({
        id: "BLJI-6",
      })}
      className={className}
      onClick={() => setOpen(true)}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "AMCFfq",
      })}
    >
      {children}
    </button>
  );
}
