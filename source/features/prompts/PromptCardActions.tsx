import type { Prompt } from "../../shared/types";
import type { ReactNode } from "react";
import { i18n as CoreI18n } from "@lingui/core";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.tsx";
import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.tsx";

import { PromptActionButton } from "./PromptActionButton.tsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { ConfirmDeleteIconButton } from "../../shared/ui/buttons/ConfirmDeleteIconButton.tsx";

export function FavoritePromptButton({
  prompt,
  toggleFavorite,
}: {
  prompt: Prompt;
  toggleFavorite: (promptToToggle: Prompt) => void;
}) {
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

interface OwnPromptActionsProps {
  prompt: Prompt;
  duplicatePrompt: (promptToCopy: { title: ReactNode }) => void;
  editPrompt: (prompt: Prompt) => void;
  deletePrompt: (prompt: Prompt) => void;
}

/** Clone, edit and delete, for prompts the user owns. */
export function OwnPromptActions({
  prompt,
  duplicatePrompt,
  editPrompt,
  deletePrompt,
}: OwnPromptActionsProps) {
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
