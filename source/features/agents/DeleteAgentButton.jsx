import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { DeleteConfirmText } from "../../shared/ui/text/DeleteConfirmText.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { DeleteIconSlot } from "../../shared/ui/text/DeleteIconSlot.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";

export function DeleteAgentButton({
  character,
  setUserCharacters,
  setDeletedCharacterIDs,
  scheduleSync,
  deleteAllCharacterVersions,
}) {
  return (
    <ConfirmationButton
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
      padding="iconLg"
      tone="error"
      outlineColor="red"
      confirmText={() => (
        <DeleteConfirmText
          aria-label={i18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-content={i18n._({
            id: "BTpdhg" /* Click to confirm */,
          })}
          data-tooltip-id="global"
        >
          <Trans id="Aqw8Kb" /* Sure? */ />
        </DeleteConfirmText>
      )}
    >
      <DeleteIconSlot
        aria-label={i18n._({
          id: "t_YqKh" /* Remove */,
        })}
        data-tooltip-content={i18n._({
          id: "t_YqKh" /* Remove */,
        })}
        data-tooltip-id="global"
      >
        <TrashIcon className="h-[18px] w-[18px]" />
      </DeleteIconSlot>
    </ConfirmationButton>
  );
}
