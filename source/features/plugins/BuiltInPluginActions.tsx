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
    <div className="flex flex-wrap items-center gap-2">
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
              <Trans id="Sure?" />
            </ThemedButton>
          )}
        >
          <ThemedButton
            icon={<OverlappingSquaresIcon className="w-4 h-4" />}
            data-element-id="plugins-editor-duplicate-initial-button"
            as="span"
            theme="light-slate"
          >
            <Trans id="Duplicate" />
          </ThemedButton>
        </ConfirmationButton>
      ) : null}
      <ThemedButton
        icon={<CloseIcon className="w-4 h-4" />}
        data-element-id="plugins-editor-cancel-button"
        theme="light-slate"
        onClick={onCanceled}
      >
        <Trans id="Cancel" />
      </ThemedButton>
      {isSystemPlugin ? null : (
        <ThemedButton
          icon={<CheckIcon className="w-4 h-4" />}
          data-element-id="plugins-editor-save-button"
          onClick={onSave}
        >
          <Trans id="Save" />
        </ThemedButton>
      )}
    </div>
  );
}
