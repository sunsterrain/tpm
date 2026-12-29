import { SearchShortcutButton } from "../../search/SearchShortcutButton.tsx";
import { PlusIcon } from "../../../../shared/icons/PlusIcon.tsx";

export function ComposerSearchMenuButton({
  setIsOutputSettingsOpen,
}: {
  setIsOutputSettingsOpen: (value: boolean) => void;
}) {
  return (
    <SearchShortcutButton setOpen={setIsOutputSettingsOpen}>
      <PlusIcon className="w-5 h-5 shrink-0" />
    </SearchShortcutButton>
  );
}
