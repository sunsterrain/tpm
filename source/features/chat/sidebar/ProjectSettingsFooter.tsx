import { OrangeSmallNote } from "../../../shared/ui/common/OrangeSmallNote.tsx";
import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import type { MouseEvent } from "react";

interface ProjectSettingsFooterProps {
  hasUnsavedChanges: boolean;
  discardChanges: () => void;
  saveProjectSettings: (event: MouseEvent<any>) => void;
}

/** Discard and save buttons, with a note while there are unsaved changes. */
export function ProjectSettingsFooter({
  hasUnsavedChanges,
  discardChanges,
  saveProjectSettings,
}: ProjectSettingsFooterProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      {hasUnsavedChanges ? (
        <OrangeSmallNote>
          <Trans id="You have unsaved changes." />
        </OrangeSmallNote>
      ) : null}
      {hasUnsavedChanges ? (
        <ConfirmationButton
          data-element-id="project-settings-discard-button"
          onConfirmed={discardChanges}
          className="hover:bg-red-600/80 active:bg-red-600/75 rounded-xl font-semibold text-sm px-4 whitespace-nowrap antialiased text-white bg-red-600 h-10 sm:text-base"
          confirmText={() => (
            <span {...tooltip(i18n._("Click again to confirm"))}>
              <Trans id="Sure?" />
            </span>
          )}
        >
          <span>
            <Trans id="Discard changes" />
          </span>
        </ConfirmationButton>
      ) : null}
      <ThemedButton
        data-element-id="project-settings-save-button"
        onClick={saveProjectSettings}
        theme="slate"
        size="size10"
      >
        <span>
          <Trans id="Save" />
        </span>
      </ThemedButton>
    </div>
  );
}
