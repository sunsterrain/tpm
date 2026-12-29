import { Row } from "../../../shared/ui/Row.tsx";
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
    <Row justify="end" gap="2">
      {hasUnsavedChanges ? (
        <OrangeSmallNote>
          <Trans id="TKppIR" /* You have unsaved changes. */ />
        </OrangeSmallNote>
      ) : null}
      {hasUnsavedChanges ? (
        <ConfirmationButton
          data-element-id="project-settings-discard-button"
          onConfirmed={discardChanges}
          hoverFill="redPressed"
          rounded="xl"
          weight="semibold"
          scale="sm"
          padding="wide"
          wrap="nowrap"
          antialiased
          tone="white"
          fill="redStrong"
          h="10"
          scaleSm="base"
          confirmText={() => (
            <span
              {...tooltip(
                i18n._({
                  id: "GdhD7H" /* Click again to confirm */,
                }),
              )}
            >
              <Trans id="Aqw8Kb" /* Sure? */ />
            </span>
          )}
        >
          <span>
            <Trans id="3EbjfR" /* Discard changes */ />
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
          <Trans id="tfDRzk" /* Save */ />
        </span>
      </ThemedButton>
    </Row>
  );
}
