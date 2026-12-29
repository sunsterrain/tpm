import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.tsx";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import type { Plugin } from "../../shared/types";
import type { MouseEvent } from "react";

interface BuiltInPluginActionsProps {
  isSystemPlugin: boolean;
  plugin: Plugin;
  onDuplicated?: (() => void) | undefined;
  onCanceled: (event: MouseEvent<any>) => void;
  onSave: (event: MouseEvent<any>) => void;
}

export function BuiltInPluginActions({
  isSystemPlugin,
  plugin,
  onDuplicated,
  onCanceled,
  onSave,
}: BuiltInPluginActionsProps) {
  return (
    <WrappingRow align="center" gap="2">
      {isSystemPlugin && !plugin.internalPlugin ? (
        <ConfirmationButton
          data-element-id="plugins-editor-duplicate-button"
          onConfirmed={onDuplicated}
          confirmText={() => (
            <ThemedButton
              icon={<OverlappingSquaresIcon size="4" />}
              data-element-id="plugins-editor-duplicate-confirm-button"
              as="span"
              theme="light-slate"
            >
              <Trans id="Aqw8Kb" /* Sure? */ />
            </ThemedButton>
          )}
        >
          <ThemedButton
            icon={<OverlappingSquaresIcon size="4" />}
            data-element-id="plugins-editor-duplicate-initial-button"
            as="span"
            theme="light-slate"
          >
            <Trans id="euc6Ns" /* Duplicate */ />
          </ThemedButton>
        </ConfirmationButton>
      ) : null}
      <ThemedButton
        icon={<CloseIcon size="4" />}
        data-element-id="plugins-editor-cancel-button"
        theme="light-slate"
        onClick={onCanceled}
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </ThemedButton>
      {isSystemPlugin ? null : (
        <ThemedButton
          icon={<CheckIcon size="4" />}
          data-element-id="plugins-editor-save-button"
          onClick={onSave}
        >
          <Trans id="tfDRzk" /* Save */ />
        </ThemedButton>
      )}
    </WrappingRow>
  );
}
