import { Row } from "../../shared/ui/Row.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { Trans, useLingui } from "@lingui/react";

export function SkillStoreBulkActions({
  selectedUUIDs,
  visibleSkills,
  setSelectedUUIDs,
  isDisabled,
  installSkills,
  isMountedRef,
  setMultiSelectMode,
}) {
  const { _: translate } = useLingui();
  return (
    <Row gap="8">
      <LabeledCheckbox
        data-element-id="skills-store-select-all-checkbox"
        checked={selectedUUIDs.length === visibleSkills.length}
        onChange={() => {
          if (selectedUUIDs.length === visibleSkills.length) {
            setSelectedUUIDs([]);
          } else {
            setSelectedUUIDs(visibleSkills.map((skill) => skill.uuid));
          }
        }}
        label={translate({
          id: "wgNoIs" /* Select all */,
        })}
        disabled={isDisabled}
      />
      <CenteredRow gap="2" nowrap>
        <ThemedButton
          data-element-id="skills-store-install-selected-button"
          onClick={async () => {
            if ((await installSkills(selectedUUIDs)) && isMountedRef.current) {
              setSelectedUUIDs([]);
              setMultiSelectMode(false);
            }
          }}
          type="button"
          disabled={selectedUUIDs.length === 0 || isDisabled}
          theme="green"
        >
          {isDisabled ? <LoadingSpinner className="text-white" /> : null}
          <span>
            {isDisabled ? null : (
              <>
                <Trans id="TKQ7K-" /* Install */ />
                {" ("}
                {selectedUUIDs.length})
              </>
            )}
          </span>
        </ThemedButton>
        <ThemedButton
          data-element-id="skills-store-cancel-select-button"
          onClick={() => {
            setSelectedUUIDs([]);
            setMultiSelectMode(false);
          }}
          type="button"
          theme="white"
          disabled={isDisabled}
        >
          <span>
            <Trans id="dEgA5A" /* Cancel */ />
          </span>
        </ThemedButton>
      </CenteredRow>
    </Row>
  );
}
