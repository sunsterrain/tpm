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
        <span className="flex flex-col gap-2">
          <Text as="span" scale="base" weight="medium" className="leading-none">
            <Trans id="sfnZ-f" />
          </Text>
          <span className="text-xs text-slate-500 dark:text-slate-300">
            <Trans id="HPQQEj" />
          </span>
        </span>
        <ChevronRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90" />
      </summary>
      <div className="mx-4 pb-4 w-full max-w-max xs:max-w-[700px] grid grid-cols-1 xs:grid-cols-2 gap-x-6 gap-y-2 text-start">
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
                as="input"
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
      </div>
    </details>
  );
}
