import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.tsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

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
      aria-label={i18n._("Open Editor")}
      data-tooltip-content={showsLabel ? undefined : i18n._("Open Editor")}
      data-tooltip-id={showsLabel ? undefined : "global"}
      onClick={onClick}
      showsLabel={showsLabel}
    >
      <PencilLineIcon className="w-5 h-5 shrink-0" />
      {showsLabel ? (
        <span
          className={`text-sm whitespace-nowrap ${isHighlighted ? "animate-activity-text" : ""}`}
        >
          <Trans id="Open Editor" />
        </span>
      ) : null}
    </ComposerIconButton>
  );
}
