import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.jsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";

/** Opens the draft in the full editor. Shows its name when the draft calls for it. */
export function OpenEditorButton({ showsLabel, isHighlighted, onClick }) {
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
