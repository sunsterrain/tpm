import {
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
} from "../backup/syncPreferences.ts";
import { syncOptionSections } from "./accountHelpers.ts";
import { defaultExportSelections } from "../backup/dataTypes.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";

import { SmallFaintSpan } from "../../shared/ui/common/SmallFaintSpan.tsx";

import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { SettingsSectionSummaryLine } from "./ui/SettingsSectionSummaryLine.tsx";
import { SummaryChevron } from "./ui/SummaryChevron.tsx";

export function SyncOptions() {
  const [syncSettingsEnabledMap, setSyncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [syncSettingsEnabledMapOpen, setSyncSettingsEnabledMapOpen] =
    useSyncSettingsEnabledMapOpen(false);
  const { i18n } = useLingui();
  const { scheduleSync } = useSession();
  return (
    <details className="group gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
      <SettingsSectionSummaryLine className="p-4">
        <span className="flex flex-col gap-2">
          <span className="leading-none text-base font-medium">
            <Trans id="Sync Settings" />
          </span>
          <SmallFaintSpan>
            <Trans id="Choose what data to sync across your devices" />
          </SmallFaintSpan>
        </span>
        <SummaryChevron />
      </SettingsSectionSummaryLine>
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-x-6 gap-y-2 mx-4 pb-4 w-full text-start max-w-max xs:max-w-[700px]">
        {syncOptionSections.map((syncOptionSection) => {
          const isChecked =
            syncSettingsEnabledMap[syncOptionSection.id] ??
            defaultExportSelections[syncOptionSection.id];
          return (
            <label
              className={`flex items-center gap-x-2 ${syncOptionSection.fullWidth ? "xs:col-span-2" : ""}`}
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
            </label>
          );
        })}
      </div>
    </details>
  );
}
