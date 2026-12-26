import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { OverlappingSquaresIcon } from "../../shared/icons/OverlappingSquaresIcon.jsx";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";

export function BuiltInPluginActions({ isSystemPlugin, plugin, onDuplicated, onCanceled, onSave }) {
  return (
    <WrappingRow align="center" gap="2">
      {isSystemPlugin && !plugin.internalPlugin ? (
        <ConfirmationButton
          data-element-id="plugins-editor-duplicate-button"
          onConfirmed={onDuplicated}
          confirmText={() => (
            <ThemedButton
              icon={<OverlappingSquaresIcon className="w-4 h-4" />}
              data-element-id="plugins-editor-duplicate-confirm-button"
              as="span"
              theme="light-slate"
            >
              <Trans id="Aqw8Kb" /* Sure? */ />
            </ThemedButton>
          )}
        >
          <ThemedButton
            icon={<OverlappingSquaresIcon className="w-4 h-4" />}
            data-element-id="plugins-editor-duplicate-initial-button"
            as="span"
            theme="light-slate"
          >
            <Trans id="euc6Ns" /* Duplicate */ />
          </ThemedButton>
        </ConfirmationButton>
      ) : null}
      <ThemedButton
        icon={<CloseIcon className="w-4 h-4" />}
        data-element-id="plugins-editor-cancel-button"
        theme="light-slate"
        onClick={onCanceled}
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </ThemedButton>
      {isSystemPlugin ? null : (
        <ThemedButton
          icon={<CheckIcon className="w-4 h-4" />}
          data-element-id="plugins-editor-save-button"
          onClick={onSave}
        >
          <Trans id="tfDRzk" /* Save */ />
        </ThemedButton>
      )}
    </WrappingRow>
  );
}
