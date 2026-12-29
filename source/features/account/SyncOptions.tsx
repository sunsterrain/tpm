import {
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
} from "../backup/syncPreferences.ts";
import { syncOptionSections } from "./accountHelpers.ts";
import { defaultExportSelections } from "../backup/dataTypes.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { SmallFaintSpan } from "../../shared/ui/common/SmallFaintSpan.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { SettingsSectionSummaryLine } from "./ui/SettingsSectionSummaryLine.tsx";
import { SummaryChevron } from "./ui/SummaryChevron.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import type { ComponentProps } from "react";

function SyncSettingsDetails(props: ComponentProps<"details">) {
  return (
    <details
      className="group gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl"
      {...props}
    />
  );
}

function SyncOptionGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid
      gapX={6}
      gapY={2}
      mx="4"
      pb="4"
      fullWidth
      className="max-w-max xs:max-w-[700px]"
      textAlign="start"
      {...props}
    />
  );
}

export function SyncOptions() {
  const [syncSettingsEnabledMap, setSyncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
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
            <Trans id="HPQQEj" /* Choose what data to sync across your devices */ />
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
              spanColsXs={syncOptionSection.fullWidth ? "2" : undefined}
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
