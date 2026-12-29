import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.tsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";
import type { MouseEventHandler } from "react";

interface OpenEditorButtonProps {
  showsLabel: boolean;
  isHighlighted: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

/** Opens the draft in the full editor. Shows its name when the draft calls for it. */
export function OpenEditorButton({ showsLabel, isHighlighted, onClick }: OpenEditorButtonProps) {
  return (
    <ComposerIconButton
      data-element-id="chat-input-open-editor-button"
      type="button"
      aria-label={i18n._({
        id: "-2KIdc" /* Open Editor */,
      })}
      data-tooltip-content={
        showsLabel
          ? undefined
          : i18n._({
              id: "-2KIdc" /* Open Editor */,
            })
      }
      data-tooltip-id={showsLabel ? undefined : "global"}
      onClick={onClick}
      showsLabel={showsLabel}
    >
      <PencilLineIcon size="5" noShrink />
      {showsLabel ? (
        <Text scale="sm" nowrap animate={isHighlighted ? "activity-text" : undefined}>
          <Trans id="-2KIdc" /* Open Editor */ />
        </Text>
      ) : null}
    </ComposerIconButton>
  );
}
