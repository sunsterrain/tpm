import { i18n } from "@lingui/core";
import { ConfirmDeleteIconButton } from "../../shared/ui/buttons/ConfirmDeleteIconButton.tsx";
import type { Agent } from "../../shared/types";

interface DeleteAgentButtonProps {
  character: Agent;
  setUserCharacters: (next: (previousUserCharacters: Agent[]) => Agent[]) => void;
  setDeletedCharacterIDs: (
    nextStateOrUpdater: (previousDeletedCharacterIDs: string[]) => string[],
  ) => void;
  scheduleSync: () => void;
  deleteAllCharacterVersions: (characterID?: string | undefined) => void;
}

export function DeleteAgentButton({
  character,
  setUserCharacters,
  setDeletedCharacterIDs,
  scheduleSync,
  deleteAllCharacterVersions,
}: DeleteAgentButtonProps) {
  const removeLabel = i18n._({ id: "t_YqKh" /* Remove */ });
  return (
    <ConfirmDeleteIconButton
      data-element-id="agents-card-delete-button"
      data-element-key={character.id}
      onConfirmed={() => {
        setUserCharacters!((previousUserCharacters: Agent[]) =>
          previousUserCharacters.filter(
            (previousUserCharacter) => previousUserCharacter.id !== character.id,
          ),
        );
        setDeletedCharacterIDs((previousDeletedCharacterIDs) => [
          ...previousDeletedCharacterIDs,
          character.id,
        ]);
        scheduleSync();
        deleteAllCharacterVersions();
      }}
      tooltipText={removeLabel}
      iconLabel={removeLabel}
    />
  );
}
