import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Trans } from "@lingui/react";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";

export function PromptStoreBulkActions({
  selectedPromptIDs,
  visiblePrompts,
  setSelectedPromptIDs,
  onSelected,
  setIsSelectingMultiple,
}) {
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
