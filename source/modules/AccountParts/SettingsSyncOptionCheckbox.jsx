import {
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
  syncOptionSections,
} from "../Account.jsx";
import { defaultExportSelections } from "../ChatUtilities.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { SmallFaintSpan } from "../components/common/SmallFaintSpan.jsx";

import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Label } from "../components/ui/Label.jsx";

import { CheckboxField } from "../components/fields/CheckboxField.jsx";
import { SettingsSectionSummaryLine } from "../components/text/SettingsSectionSummaryLine.jsx";
import { SummaryChevron } from "../components/icons/SummaryChevron.jsx";
import {
  SyncOptionGrid,
  SyncSettingsDetails,
} from "./SettingsSyncOptionCheckboxElements.jsx";
export function SettingsSyncOptionCheckbox() {
  const [syncSettingsEnabledMap, setSyncSettingsEnabledMap] =
    useSyncSettingsEnabledMap({});
  const [syncSettingsEnabledMapOpen, setSyncSettingsEnabledMapOpen] =
    useSyncSettingsEnabledMapOpen(false);
  const { i18n } = useLingui();
  const { scheduleSync } = useSession();
  return (
    <SyncSettingsDetails>
      <SettingsSectionSummaryLine padding="4">
        <Text flex column gap="2">
          <Text leading="none" scale="base" weight="medium">
            <Trans id="sfnZ-f" /* Sync Settings */ />
          </Text>
          <SmallFaintSpan>
            <Trans
              id="HPQQEj" /* Choose what data to sync across your devices */
            />
          </SmallFaintSpan>
        </Text>
        <SummaryChevron />
      </SettingsSectionSummaryLine>
      <SyncOptionGrid
        columns={{
          base: 1,
          xs: 2,
        }}
      >
        {syncOptionSections.map((syncOptionSection) => {
          const isChecked =
            syncSettingsEnabledMap[syncOptionSection.id] ??
            defaultExportSelections[syncOptionSection.id];
          return (
            <Label
              layout="row"
              align="center"
              gapX="2"
              className={joinClassNames(
                syncOptionSection.fullWidth && "xs:col-span-2",
              )}
              key={syncOptionSection.id}
            >
              <CheckboxField
                data-element-id="settings-sync-option-checkbox"
                data-element-key={syncOptionSection.id}
                type="checkbox"
                checked={isChecked}
                onChange={() => {
                  setSyncSettingsEnabledMap({
                    ...syncSettingsEnabledMap,
                    [syncOptionSection.id]: !isChecked,
                  });
                  scheduleSync();
                }}
              />
              <span>{i18n._(syncOptionSection.label)}</span>
            </Label>
          );
        })}
      </SyncOptionGrid>
    </SyncSettingsDetails>
  );
}
