import {
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
} from "../backup/syncPreferences.js";
import { syncOptionSections } from "./accountHelpers.js";
import { defaultExportSelections } from "../backup/dataTypes.js";
import { useSession } from "../../services/sync/Session.js";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { SmallFaintSpan } from "../../shared/ui/common/SmallFaintSpan.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Label } from "../../shared/ui/Label.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { SettingsSectionSummaryLine } from "../../shared/ui/text/SettingsSectionSummaryLine.jsx";
import { SummaryChevron } from "../../shared/ui/icons/SummaryChevron.jsx";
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
