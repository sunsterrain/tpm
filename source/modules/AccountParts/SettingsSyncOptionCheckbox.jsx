import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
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
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Field } from "../components/ui/Field.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Label } from "../components/ui/Label.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export function SettingsSyncOptionCheckbox() {
  const [syncSettingsEnabledMap, setSyncSettingsEnabledMap] =
    useSyncSettingsEnabledMap({});
  const [syncSettingsEnabledMapOpen, setSyncSettingsEnabledMapOpen] =
    useSyncSettingsEnabledMapOpen(false);
  const { i18n } = useLingui();
  const { scheduleSync } = useSession();
  return (
    <details className="group gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
      <SummaryLine
        layout="row"
        gap="2"
        padding="4"
        justify="between"
        cursor="pointer"
        className="-mb-4 flex-row"
      >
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
        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
      </SummaryLine>
      <ResponsiveGrid
        columns={{
          base: 1,
          xs: 2,
        }}
        gapX={6}
        gapY={2}
        mx="4"
        pb="4"
        fullWidth
        className="max-w-max xs:max-w-[700px]"
        textAlign="start"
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
              <Field
                data-element-id="settings-sync-option-checkbox"
                data-element-key={syncOptionSection.id}
                type="checkbox"
                variant="soft"
                scale="box"
                rounded="lg"
                layout="none"
                focusLine="none"
                plainLook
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
      </ResponsiveGrid>
    </details>
  );
}
