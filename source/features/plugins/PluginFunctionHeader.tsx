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
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <McpConnectorSettings type={type} />
        <TruncatedTitle>{name}</TruncatedTitle>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {hasUnsavedChanges ? (
          <>
            <ConfirmationButton
              data-element-id="plugins-function-discard-button"
              onConfirmed={onDiscard}
              confirmText={() => (
                <ThemedButton
                  icon={<CloseIcon className="w-4 h-4" />}
                  data-element-id="plugins-function-discard-confirm-button"
                  className="!text-sm"
                  as="span"
                  theme="light-slate"
                >
                  <Trans id="Sure?" />
                </ThemedButton>
              )}
            >
              <ThemedButton
                icon={<CloseIcon className="w-4 h-4" />}
                data-element-id="plugins-function-discard-initial-button"
                className="!text-sm"
                as="span"
                theme="light-slate"
              >
                <Trans id="Discard changes" />
              </ThemedButton>
            </ConfirmationButton>
            <ThemedButton
              icon={<CheckIcon className="w-4 h-4" />}
              data-element-id="plugins-function-save-button"
              className="!text-sm"
              onClick={onSave}
            >
              <Trans id="Save changes" />
            </ThemedButton>
          </>
        ) : (
          <>
            <NeutralButton
              icon={<ChevronUpIcon className="w-4 h-4" />}
              data-element-id="plugins-function-collapse-button"
              type="button"
              onClick={onCollapse}
            >
              <Trans id="Collapse" />
            </NeutralButton>
            {!canDelete ? null : (
              <DangerConfirmationButton
                icon={<TrashIcon className="w-4 h-4" />}
                data-element-id="plugins-function-remove-button"
                onConfirmed={() => {
                  onDelete();
                }}
                confirmText={() => (
                  <>
                    <TrashIcon className="w-4 h-4" />
                    <span>
                      <Trans id="Sure?" />
                    </span>
                  </>
                )}
              >
                <Trans id="Remove" />
              </DangerConfirmationButton>
            )}
          </>
        )}
      </div>
    </div>
  );
}
