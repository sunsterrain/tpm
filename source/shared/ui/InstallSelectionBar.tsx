import type { ReactNode } from "react";
import { Trans, useLingui } from "@lingui/react";
import { ActionButton } from "./ActionButton.tsx";
import { LabeledCheckbox } from "./LabeledCheckbox.tsx";
import { LinkButton } from "./LinkButton.tsx";

interface InstallSelectionBarProps {
  elementIds: { selectAll: string; clear: string; install: string; reset: string };
  itemIDs: string[];
  selectedIDs: string[];
  onSelectionChange: (selectedIDs: string[]) => void;
  /** Text of the install button, with the number of picked items. */
  installLabel: ReactNode;
  onInstall: (selectedIDs: string[]) => void;
  /** Leaves the "select multiple" mode. */
  onClose: () => void;
  buttonType?: "button" | "submit";
}

/** Bar above a store list while several items are picked: select all, clear, install, reset. */
export function InstallSelectionBar({
  elementIds,
  itemIDs,
  selectedIDs,
  onSelectionChange,
  installLabel,
  onInstall,
  onClose,
  buttonType = "button",
}: InstallSelectionBarProps) {
  const { _: translate } = useLingui();
  const areAllSelected = selectedIDs.length === itemIDs.length;
  const finish = () => {
    onSelectionChange([]);
    onClose();
  };
  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center justify-center gap-4 flex-shrink-0">
        <LabeledCheckbox
          data-element-id={elementIds.selectAll}
          checked={areAllSelected}
          onChange={() => onSelectionChange(areAllSelected ? [] : itemIDs)}
          label={translate("Select All")}
        />
        {selectedIDs.length > 0 ? (
          <LinkButton
            data-element-id={elementIds.clear}
            onClick={() => onSelectionChange([])}
            variant="linkAuto"
            className="font-semibold"
          >
            <Trans id="Clear Selections ({0})" values={{ 0: selectedIDs.length }} />
          </LinkButton>
        ) : null}
      </div>
      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
        <ActionButton
          data-element-id={elementIds.install}
          onClick={() => {
            onInstall(selectedIDs);
            finish();
          }}
          type={buttonType}
          variant="success"
          className="gap-2"
          padding="cozy"
          disabled={selectedIDs.length === 0}
        >
          →<span>{installLabel}</span>
        </ActionButton>
        <ActionButton
          data-element-id={elementIds.reset}
          onClick={finish}
          type={buttonType}
          variant="danger"
          className="gap-2"
          padding="cozy"
        >
          <span>
            <Trans id="Reset" />
          </span>
        </ActionButton>
      </div>
    </div>
  );
}
