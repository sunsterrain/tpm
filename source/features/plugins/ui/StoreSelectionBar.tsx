import type { ReactNode } from "react";
import { Trans, useLingui } from "@lingui/react";
import { LabeledCheckbox } from "../../../shared/ui/LabeledCheckbox.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

interface StoreSelectionBarProps {
  elementIds: { selectAll: string; install: string; cancel: string };
  areAllSelected: boolean;
  onToggleAll: () => void;
  /** Text of the install button, with the number of picked items. */
  installLabel: ReactNode;
  canInstall: boolean;
  onInstall: () => void;
  onCancel: () => void;
  /** Shows a spinner in place of the label and locks the bar. */
  isInstalling?: boolean;
  buttonType?: "button" | "submit";
}

/** Bar above the plugin, skill and MCP stores while several items are picked. */
export function StoreSelectionBar({
  elementIds,
  areAllSelected,
  onToggleAll,
  installLabel,
  canInstall,
  onInstall,
  onCancel,
  isInstalling = false,
  buttonType = "button",
}: StoreSelectionBarProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center gap-8">
      <LabeledCheckbox
        data-element-id={elementIds.selectAll}
        checked={areAllSelected}
        onChange={onToggleAll}
        label={translate("Select all")}
        disabled={isInstalling}
      />
      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
        <ThemedButton
          icon={isInstalling ? <LoadingSpinner className="text-white" /> : null}
          data-element-id={elementIds.install}
          onClick={onInstall}
          type={buttonType}
          disabled={!canInstall || isInstalling}
          theme="green"
        >
          {isInstalling ? null : installLabel}
        </ThemedButton>
        <ThemedButton
          data-element-id={elementIds.cancel}
          onClick={onCancel}
          type={buttonType}
          theme="white"
          disabled={isInstalling}
        >
          <span>
            <Trans id="Cancel" />
          </span>
        </ThemedButton>
      </div>
    </div>
  );
}
