import { composerActionButtonClasses } from "./composerActionButtonClasses.ts";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

/** Opens the draft in the full editor. Shows its name when the draft calls for it. */
export function OpenEditorButton({ showsLabel, isHighlighted, onClick }) {
  return (
    <button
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
      className={joinClassNames(
        composerActionButtonClasses.default,
        showsLabel
          ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15"
          : "",
      )}
    >
      <PencilLineIcon className="w-5 h-5 shrink-0" />
      {showsLabel ? (
        <Text
          scale="sm"
          nowrap
          className={joinClassNames(isHighlighted ? "animate-activity-text" : "")}
        >
          <Trans id="-2KIdc" /* Open Editor */ />
        </Text>
      ) : null}
    </button>
  );
}
