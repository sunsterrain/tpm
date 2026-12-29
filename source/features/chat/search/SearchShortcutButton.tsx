import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { keyboardShortcuts as defaultKeyboardShortcuts } from "../../settings/settingsDefaults.ts";
import { useKeyboardShortcut } from "../useKeyboardShortcut.ts";
import { i18n } from "@lingui/core";
import { useKeyboardShortcuts } from "../../settings/appPreferences.ts";
import type { ReactNode } from "react";

interface SearchShortcutButtonProps {
  children: ReactNode;
  setOpen: (value: boolean) => void;
  canUseCommunityPrompts?: boolean;
  onSelected?: () => void;
  controlled?: boolean;
  systemCharacters?: any;
  orgPrompts?: any;
  modelEnabledMap?: any;
}

export function SearchShortcutButton({ children, setOpen }: SearchShortcutButtonProps) {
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
