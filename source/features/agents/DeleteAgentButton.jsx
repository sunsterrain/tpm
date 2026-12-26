import { i18n } from "@lingui/core";
import { ConfirmDeleteIconButton } from "../../shared/ui/buttons/ConfirmDeleteIconButton.jsx";

export function DeleteAgentButton({
  character,
  setUserCharacters,
  setDeletedCharacterIDs,
  scheduleSync,
  deleteAllCharacterVersions,
}) {
  const removeLabel = i18n._({ id: "t_YqKh" /* Remove */ });
  return (
    <ConfirmDeleteIconButton
      data-element-id="agents-card-delete-button"
      data-element-key={character.id}
      onConfirmed={() => {
        setUserCharacters((previousUserCharacters) =>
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
