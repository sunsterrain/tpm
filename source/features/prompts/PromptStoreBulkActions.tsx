import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Trans } from "@lingui/react";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import type { Agent } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PromptStoreBulkActionsProps {
  selectedPromptIDs: string[];
  visiblePrompts: Agent[] | Record<string, any>[];
  setSelectedPromptIDs: (value: any[] | SetStateAction<any[]>) => void;
  onSelected: (event: string[]) => void;
  setIsSelectingMultiple: Dispatch<SetStateAction<boolean>>;
}

export function PromptStoreBulkActions({
  selectedPromptIDs,
  visiblePrompts,
  setSelectedPromptIDs,
  onSelected,
  setIsSelectingMultiple,
}: PromptStoreBulkActionsProps) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center justify-center gap-4 flex-shrink-0">
        <LabeledCheckbox
          data-element-id="prompt-store-select-all-checkbox"
          checked={selectedPromptIDs?.length === visiblePrompts?.length}
          onChange={() =>
            setSelectedPromptIDs(
              selectedPromptIDs?.length === visiblePrompts?.length
                ? []
                : visiblePrompts.map((item) => item.id),
            )
          }
          label={CoreI18n._("Select All")}
        />
        {selectedPromptIDs.length ? (
          <LinkButton
            data-element-id="prompt-store-clear-selection-button"
            onClick={() => {
              setSelectedPromptIDs([]);
            }}
            variant="linkAuto"
            className="font-semibold"
          >
            <Trans
              id="Clear Selections ({0})"
              values={{
                0: selectedPromptIDs.length,
              }}
            />
          </LinkButton>
        ) : null}
      </div>
      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
        <ActionButton
          data-element-id="prompt-store-add-selected-button"
          onClick={() => {
            onSelected(selectedPromptIDs);
            setSelectedPromptIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="button"
          variant="success"
          className="gap-2"
          padding="cozy"
          disabled={selectedPromptIDs.length === 0}
        >
          →
          <span>
            <Trans id="Install selected " />
            {" ("}
            {selectedPromptIDs.length})
          </span>
        </ActionButton>
        <ActionButton
          data-element-id="prompt-store-cancel-selection-button"
          onClick={() => {
            setSelectedPromptIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="button"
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
