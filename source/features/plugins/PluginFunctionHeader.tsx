import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.tsx";
import { ChevronUpIcon } from "../../shared/icons/ChevronUpIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { NeutralButton } from "../../shared/ui/NeutralButton.tsx";

import { McpConnectorSettings } from "./McpConnectorSettings.tsx";

import { Trans } from "@lingui/react";

import { Row } from "../../shared/ui/Row.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";

import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface PluginFunctionHeaderProps {
  type: string;
  name: string;
  hasUnsavedChanges: boolean;
  canDelete: boolean;
  onDiscard: () => void;
  onSave: (event: MouseEvent<any>) => void;
  onCollapse: MouseEventHandler<HTMLButtonElement>;
  onDelete: () => void;
}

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
}: PluginFunctionHeaderProps) {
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
