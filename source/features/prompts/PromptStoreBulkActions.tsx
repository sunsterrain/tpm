import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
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
    <Stack layout="row" align="center" justify="between" wrapItems gap="4">
      <CenteredRow gap="4" shrinkNone>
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
          label={CoreI18n._({
            id: "mCB6Je" /* Select All */,
          })}
        />
        {selectedPromptIDs.length ? (
          <LinkButton
            data-element-id="prompt-store-clear-selection-button"
            onClick={() => {
              setSelectedPromptIDs([]);
            }}
            variant="linkAuto"
            weight="semibold"
          >
            <Trans
              id="UK3fsk"
              /* Clear Selections ({0}) */ values={{
                0: selectedPromptIDs.length,
              }}
            />
          </LinkButton>
        ) : null}
      </CenteredRow>
      <CenteredRow gap="2" nowrap>
        <ActionButton
          data-element-id="prompt-store-add-selected-button"
          onClick={() => {
            onSelected(selectedPromptIDs);
            setSelectedPromptIDs([]);
            setIsSelectingMultiple(false);
          }}
          type="button"
          variant="success"
          gap="2"
          padding="cozy"
          disabled={selectedPromptIDs.length === 0}
        >
          →
          <span>
            <Trans id="UCDdDm" /* Install selected */ />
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
          gap="2"
          padding="cozy"
        >
          <span>
            <Trans id="OfhWJH" /* Reset */ />
          </span>
        </ActionButton>
      </CenteredRow>
    </Stack>
  );
}
