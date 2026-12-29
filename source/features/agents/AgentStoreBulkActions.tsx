import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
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
  const { _ } = useLingui();
  return (
    <SplitRow wrapItems gap="4">
      <CenteredRow gap="4" shrinkNone>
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
          label={_({
            id: "mCB6Je" /* Select All */,
          })}
        />
        {selectedAgentIDs.length ? (
          <LinkButton
            data-element-id="agents-store-clear-selection-button"
            onClick={() => {
              setSelectedAgentIDs([]);
            }}
            variant="linkAuto"
            weight="semibold"
          >
            <Trans
              id="UK3fsk"
              /* Clear Selections ({0}) */ values={{
                0: selectedAgentIDs.length,
              }}
            />
          </LinkButton>
        ) : null}
      </CenteredRow>
      <CenteredRow gap="2" nowrap>
        <ActionButton
          data-element-id="agents-store-install-selected-button"
          onClick={() => {
            onSelected(selectedAgentIDs);
            setSelectedAgentIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="submit"
          variant="success"
          gap="2"
          padding="cozy"
          disabled={selectedAgentIDs.length === 0}
        >
          →
          <span>
            <Trans
              id="FSjswo"
              /* Install selected ({selectedCount}) */ values={{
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
          gap="2"
          padding="cozy"
        >
          <span>
            <Trans id="OfhWJH" /* Reset */ />
          </span>
        </ActionButton>
      </CenteredRow>
    </SplitRow>
  );
}
