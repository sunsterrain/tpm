import { StoreHeaderRow } from "./ui/StoreHeaderRow.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Trans, useLingui } from "@lingui/react";

import { PluginIcon } from "./PluginIcon.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";

import { PluginOverview } from "./PluginOAuthCredentialsForm.tsx";

import { PluginUserSettingsForm } from "./PluginUserSettingsForm.tsx";
import { PluginSettingTranslations } from "./PluginSettingTranslations.ts";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginCatalogDetailHeaderProps {
  headerLeading: boolean | undefined;
  openPluginDetail: (plugin: Plugin | null) => void;
  plugin: any;
  onSelected: (pluginUUIDs: string[], value: { openSettings: boolean }) => void;
  setSelectedUUIDs: Dispatch<SetStateAction<string[]>>;
}

export function PluginCatalogDetailHeader({
  headerLeading,
  openPluginDetail,
  plugin,
  onSelected,
  setSelectedUUIDs,
}: PluginCatalogDetailHeaderProps) {
  const { i18n } = useLingui();
  return (
    <div className="flex flex-col flex-1 min-h-0">
      <StoreHeaderRow className={headerLeading ? "pt-4" : ""}>
        <div className="flex items-center gap-2 text-base">
          <LinkButton
            data-element-id="plugins-store-back-button"
            onClick={() => openPluginDetail(null)}
            variant="linkMuted"
          >
            <Trans id="Plugins" />
          </LinkButton>
          <span className="text-slate-600 dark:text-slate-400">/</span>
          <div className="flex items-center justify-start gap-2">
            <PluginIcon plugin={plugin} size="small" />
            <p className="text-slate-900 dark:text-white font-semibold">{plugin.title}</p>
          </div>
        </div>
        <ThemedButton
          data-element-id="plugins-store-detail-install-button"
          onClick={() => {
            onSelected([plugin.uuid], {
              openSettings: true,
            });
            setSelectedUUIDs([]);
            openPluginDetail(null);
          }}
          type="submit"
          theme="slate"
        >
          <SmallPlusIcon />
          <Trans id="Install" />
        </ThemedButton>
      </StoreHeaderRow>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 min-h-0 overflow-y-auto custom-scrollbar">
        <PluginOverview plugin={plugin} />
        <div>
          <div className="text-xl font-semibold">
            <Trans id="Plugin settings" />
          </div>
          <PluginUserSettingsForm
            entries={{}}
            onSave={() => {}}
            userSettings={plugin.userSettings?.map((userSetting: any) =>
              PluginSettingTranslations({
                i18n,
                pluginID: plugin.id,
                setting: userSetting,
              }),
            )}
            readOnly={true}
            showInput={false}
          />
        </div>
      </div>
    </div>
  );
}
