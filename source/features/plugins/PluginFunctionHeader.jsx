import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

import { NeutralButton } from "../../shared/ui/NeutralButton.jsx";

import { McpConnectorSettings } from "./McpConnectorSettings.jsx";

import { Trans } from "@lingui/react";

import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";

import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";

/** Title row of an open plugin function, with save and discard while there are unsaved changes. */
export function PluginFunctionHeader({
  type,
  name,
  hasUnsavedChanges,
  canDelete,
  onDiscard,
  onSave,
  onCollapse,
  onDelete,
}) {
  return (
    <WrappingRow align="center" justify="between" gap="3">
      <Row gap="3" minZero>
        <McpConnectorSettings type={type} />
        <TruncatedTitle>{name}</TruncatedTitle>
      </Row>
      <WrappingRow align="center" gap="2">
        {hasUnsavedChanges ? (
          <>
            <ConfirmationButton
              data-element-id="plugins-function-discard-button"
              onConfirmed={onDiscard}
              confirmText={() => (
                <ThemedButton
                  icon={<CloseIcon size="4" />}
                  data-element-id="plugins-function-discard-confirm-button"
                  text="sm"
                  as="span"
                  theme="light-slate"
                >
                  <Trans id="Aqw8Kb" /* Sure? */ />
                </ThemedButton>
              )}
            >
              <ThemedButton
                icon={<CloseIcon size="4" />}
                data-element-id="plugins-function-discard-initial-button"
                text="sm"
                as="span"
                theme="light-slate"
              >
                <Trans id="3EbjfR" /* Discard changes */ />
              </ThemedButton>
            </ConfirmationButton>
            <ThemedButton
              icon={<CheckIcon size="4" />}
              data-element-id="plugins-function-save-button"
              text="sm"
              onClick={onSave}
            >
              <Trans id="y3aU20" /* Save changes */ />
            </ThemedButton>
          </>
        ) : (
          <>
            <NeutralButton
              icon={<ChevronUpIcon size="4" />}
              data-element-id="plugins-function-collapse-button"
              type="button"
              onClick={onCollapse}
            >
              <Trans id="H86f9p" /* Collapse */ />
            </NeutralButton>
            {!canDelete ? null : (
              <DangerConfirmationButton
                icon={<TrashIcon size="4" />}
                data-element-id="plugins-function-remove-button"
                onConfirmed={() => {
                  onDelete();
                }}
                confirmText={() => (
                  <>
                    <TrashIcon size="4" />
                    <span>
                      <Trans id="Aqw8Kb" /* Sure? */ />
                    </span>
                  </>
                )}
              >
                <Trans id="t_YqKh" /* Remove */ />
              </DangerConfirmationButton>
            )}
          </>
        )}
      </WrappingRow>
    </WrappingRow>
  );
}
