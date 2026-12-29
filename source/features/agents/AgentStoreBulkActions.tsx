import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Trans, useLingui } from "@lingui/react";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentStoreBulkActionsProps {
  selectedAgentIDs: string[];
  matchingBuiltInAgents: Record<string, any>[];
  setSelectedAgentIDs: (value: any[] | SetStateAction<any[]>) => void;
  onSelected: (event: string[]) => void;
  setIsSelectingMultiple: Dispatch<SetStateAction<boolean>>;
  selectedAgentCount: number;
}

export function AgentStoreBulkActions({
  selectedAgentIDs,
  matchingBuiltInAgents,
  setSelectedAgentIDs,
  onSelected,
  setIsSelectingMultiple,
  selectedAgentCount,
}: AgentStoreBulkActionsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex justify-between items-center flex-wrap gap-4">
      <div className="flex items-center justify-center gap-4 flex-shrink-0">
        <LabeledCheckbox
          data-element-id="agents-store-select-all-checkbox"
          checked={selectedAgentIDs?.length === matchingBuiltInAgents.length}
          onChange={() => {
            if (selectedAgentIDs?.length === matchingBuiltInAgents.length) {
              setSelectedAgentIDs([]);
            } else {
              setSelectedAgentIDs(matchingBuiltInAgents.map((item) => item.id));
            }
          }}
          label={translate("Select All")}
        />
        {selectedAgentIDs.length ? (
          <LinkButton
            data-element-id="agents-store-clear-selection-button"
            onClick={() => {
              setSelectedAgentIDs([]);
            }}
            variant="linkAuto"
            className="font-semibold"
          >
            <Trans
              id="Clear Selections ({0})"
              values={{
                0: selectedAgentIDs.length,
              }}
            />
          </LinkButton>
        ) : null}
      </div>
      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
        <ActionButton
          data-element-id="agents-store-install-selected-button"
          onClick={() => {
            onSelected(selectedAgentIDs);
            setSelectedAgentIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="submit"
          variant="success"
          className="gap-2"
          padding="cozy"
          disabled={selectedAgentIDs.length === 0}
        >
          →
          <span>
            <Trans
              id="Install selected ({selectedCount})"
              values={{
                selectedCount: selectedAgentCount,
              }}
            />
          </span>
        </ActionButton>
        <ActionButton
          data-element-id="agents-store-cancel-selection-button"
          onClick={() => {
            setSelectedAgentIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="submit"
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
