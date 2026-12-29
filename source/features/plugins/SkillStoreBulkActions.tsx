import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Trans, useLingui } from "@lingui/react";
import type { Dispatch, RefObject, SetStateAction } from "react";

interface SkillStoreBulkActionsProps {
  selectedUUIDs: string[];
  visibleSkills: Record<string, any>[];
  setSelectedUUIDs: (value: any[] | SetStateAction<any[]>) => void;
  isDisabled: boolean;
  installSkills: (
    items: string[],
    selectOptions?: { openSettings: boolean } | undefined,
  ) => Promise<boolean>;
  isMountedRef: RefObject<boolean>;
  setMultiSelectMode: Dispatch<SetStateAction<boolean>>;
}

export function SkillStoreBulkActions({
  selectedUUIDs,
  visibleSkills,
  setSelectedUUIDs,
  isDisabled,
  installSkills,
  isMountedRef,
  setMultiSelectMode,
}: SkillStoreBulkActionsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center gap-8">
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
        label={translate("Select all")}
        disabled={isDisabled}
      />
      <div className="flex items-center justify-center gap-2 whitespace-nowrap">
        <ThemedButton
          icon={isDisabled ? <LoadingSpinner className="text-white" /> : null}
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
          {isDisabled ? null : (
            <>
              <Trans id="Install" />
              {" ("}
              {selectedUUIDs.length})
            </>
          )}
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
            <Trans id="Cancel" />
          </span>
        </ThemedButton>
      </div>
    </div>
  );
}
