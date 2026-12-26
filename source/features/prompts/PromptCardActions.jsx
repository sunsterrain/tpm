import { i18n as CoreI18n } from "@lingui/core";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.jsx";
import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.jsx";

import { PromptActionButton } from "./PromptActionButton.jsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { ConfirmDeleteIconButton } from "../../shared/ui/buttons/ConfirmDeleteIconButton.jsx";

export function FavoritePromptButton({ prompt, toggleFavorite }) {
  const isFavorite = !!prompt.favoritedAt;
  return (
    <PromptActionButton
      elementId="prompt-library-favorite-button"
      tooltipContent={
        isFavorite
          ? CoreI18n._({ id: "oGlwk-" /* Unfavorite */ })
          : CoreI18n._({ id: "6Ki4Pv" /* Favorite */ })
      }
      iconClassName={isFavorite ? "!text-yellow-500 dark:group-hover:!text-yellow-500" : ""}
      icon={isFavorite ? StarFilledIcon : StarOutlineIcon}
      onClick={() => toggleFavorite(prompt)}
    />
  );
}

/** Clone, edit and delete, for prompts the user owns. */
export function OwnPromptActions({ prompt, duplicatePrompt, editPrompt, deletePrompt }) {
  return (
    <>
      <PromptActionButton
        elementId="prompt-library-clone-button"
        icon={CopyIcon}
        tooltipContent={CoreI18n._({ id: "9UQ730" /* Clone */ })}
        onClick={() => duplicatePrompt(prompt)}
      />
      <PromptActionButton
        elementId="prompt-library-edit-button"
        icon={EditPencilIcon}
        tooltipContent={CoreI18n._({ id: "ePK91l" /* Edit */ })}
        onClick={() => editPrompt(prompt)}
      />
      <ConfirmDeleteIconButton
        data-element-id="prompt-library-delete-button"
        data-element-key={prompt.id}
        onConfirmed={() => deletePrompt(prompt)}
        tooltipText={CoreI18n._({ id: "cnGeoo" /* Delete */ })}
      />
    </>
  );
}
