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
              data-element-id="plugins-editor-duplicate-confirm-button"
              as="span"
              theme="light-slate"
            >
              <OverlappingSquaresIcon className="w-4 h-4" />
              <span>
                <Trans id="Aqw8Kb" /* Sure? */ />
              </span>
            </ThemedButton>
          )}
        >
          <ThemedButton
            data-element-id="plugins-editor-duplicate-initial-button"
            as="span"
            theme="light-slate"
          >
            <OverlappingSquaresIcon className="w-4 h-4" />
            <span>
              <Trans id="euc6Ns" /* Duplicate */ />
            </span>
          </ThemedButton>
        </ConfirmationButton>
      ) : null}
      <ThemedButton
        data-element-id="plugins-editor-cancel-button"
        theme="light-slate"
        onClick={onCanceled}
      >
        <CloseIcon className="w-4 h-4" />
        <span>
          <Trans id="dEgA5A" /* Cancel */ />
        </span>
      </ThemedButton>
      {isSystemPlugin ? null : (
        <ThemedButton data-element-id="plugins-editor-save-button" onClick={onSave}>
          <CheckIcon className="w-4 h-4" />
          <span>
            <Trans id="tfDRzk" /* Save */ />
          </span>
        </ThemedButton>
      )}
    </WrappingRow>
  );
}
