import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import {
  useSyncSettingsEnabledMap,
  useSyncSettingsEnabledMapOpen,
  syncOptionSections,
} from "../Account.jsx";
import { defaultExportSelections, joinClassNames } from "../ChatUtilities.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { SmallFaintSpan } from "../components/common/SmallFaintSpan.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Field } from "../components/ui/Field.jsx";
export function SettingsSyncOptionCheckboxView() {
  let [syncSettingsEnabledMap, setSyncSettingsEnabledMap] =
      useSyncSettingsEnabledMap({}),
    [syncSettingsEnabledMapOpen, setSyncSettingsEnabledMapOpen] =
      useSyncSettingsEnabledMapOpen(false),
    { i18n } = useLingui(),
    { scheduleSync } = useSession();
  return (
    <details className="group gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl">
      <summary className="cursor-pointer p-4 -mb-4 flex flex-row items-center justify-between gap-2">
        <Text flex className="flex-col" gap="2">
          <Text className="leading-none" scale="base" weight="medium">
            <Trans id="sfnZ-f" />
          </Text>
          <SmallFaintSpan>
            <Trans id="HPQQEj" />
          </SmallFaintSpan>
        </Text>
        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
      </summary>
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
          let isChecked =
            syncSettingsEnabledMap[syncOptionSection.id] ??
            defaultExportSelections[syncOptionSection.id];
          return (
            <label
              className={joinClassNames(
                "flex items-center gap-x-2",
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
                className="appearance-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"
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
      </ResponsiveGrid>
    </details>
  );
}
