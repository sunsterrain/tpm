import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { EmptyStateText } from "./ui/EmptyStateText.tsx";
import { Trans } from "@lingui/react";

import { StoreItemCard } from "./ui/StoreItemCard.tsx";

import { PluginIcon } from "./PluginIcon.tsx";

import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { InstalledMark } from "./ui/InstalledMark.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { StoreInstallButton } from "./ui/StoreInstallButton.tsx";
import { AddToStoreCardButton } from "./PluginStoreElements.tsx";
import { toggleInList } from "../../shared/utils/toggleSelection.ts";

interface PluginCatalogResultsProps {
  activeQuery: string;
  catalogItems: Record<string, any>[];
  allPlugins: any[];
  installedUUIDs: string[];
  onSelectSingleUUID: Dispatch<SetStateAction<string | null>>;
  openPluginDetail: any;
  isSelectingMultiple: boolean;
  selectedUUIDs: string[];
  setSelectedUUIDs: Dispatch<SetStateAction<string[]>>;
  onSelected: (pluginUUIDs: string[], value: { openSettings: boolean }) => void;
  onAddNew: ((...args: any[]) => void) | null | undefined;
  locked: boolean;
}

export function PluginCatalogResults({
  activeQuery,
  catalogItems,
  allPlugins,
  installedUUIDs,
  onSelectSingleUUID,
  openPluginDetail,
  isSelectingMultiple,
  selectedUUIDs,
  setSelectedUUIDs,
  onSelected,
  onAddNew,
  locked,
}: PluginCatalogResultsProps) {
  return (
    <div className="@container overflow-auto">
      {activeQuery && catalogItems.length === 0 ? (
        <EmptyStateText>
          <Trans id="No plugins found for " />"{activeQuery}"
        </EmptyStateText>
      ) : null}
      <div
        data-element-id="plugins-store-list"
        className="grid grid-cols-1 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4 gap-4"
      >
        {catalogItems.map((plugin) => (
          <StoreItemCard
            data-element-id="plugins-store-item"
            data-element-key={plugin.uuid}
            onClick={() => {
              if (allPlugins && installedUUIDs.includes(plugin.uuid)) {
                const matchingPlugin = allPlugins.find(
                  (allPlugin) =>
                    allPlugin.sourceUUID === plugin.uuid || allPlugin.uuid === plugin.uuid,
                );
                if (matchingPlugin?.isOrgPlugin) {
                  onSelectSingleUUID(plugin.uuid);
                } else {
                  onSelectSingleUUID(matchingPlugin.uuid);
                }
              } else openPluginDetail(plugin);
            }}
            key={plugin.uuid}
          >
            <div className="flex justify-between items-center overflow-hidden gap-4">
              <div className="flex items-center justify-start gap-4 w-full">
                <div className="flex-shrink-0">
                  <PluginIcon plugin={plugin} size="medium" />
                </div>
                <div className="w-full space-y-1">
                  <div className="flex items-center justify-start gap-1 flex-wrap">
                    <p className="text-sm font-semibold line-clamp-2">{plugin.title}</p>
                    <p className="flex items-center justify-start gap-1">
                      {plugin.authenticationType === "AUTH_TYPE_OAUTH" ? (
                        <OauthText data-tooltip-id="client-plugin-tooltip">OAuth</OauthText>
                      ) : null}
                    </p>
                  </div>
                  <TwoLineDescription>
                    {(plugin.overviewMarkdown || "").replace(/^#(#?) .*\n/, "").substring(0, 100)}
                  </TwoLineDescription>
                </div>
              </div>
              {isSelectingMultiple ? (
                <div
                  data-element-id="plugins-store-item-select-panel"
                  onClick={(event) => event.stopPropagation()}
                >
                  <LabeledCheckbox
                    data-element-id="plugins-store-item-checkbox"
                    checked={selectedUUIDs.includes(plugin.uuid)}
                    onChange={() => {
                      setSelectedUUIDs((previousItems) => toggleInList(previousItems, plugin.uuid));
                    }}
                  />
                </div>
              ) : null}
            </div>
            {isSelectingMultiple ? null : (
              <div>
                {installedUUIDs.includes(plugin.uuid) ? (
                  <InstalledMark>
                    <CheckIcon className="w-4 h-4" />
                  </InstalledMark>
                ) : (
                  <StoreInstallButton
                    data-element-id="plugins-store-item-install-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelected([plugin.uuid], {
                        openSettings: true,
                      });
                      setSelectedUUIDs([]);
                      openPluginDetail(null);
                    }}
                  >
                    <Trans id="Install" />
                  </StoreInstallButton>
                )}
              </div>
            )}
          </StoreItemCard>
        ))}
        {onAddNew && !isSelectingMultiple ? (
          <AddToStoreCardButton
            data-element-id="plugins-store-add-card-button"
            onClick={onAddNew}
            disabled={locked}
          >
            <Trans id="Add new plugin" />
          </AddToStoreCardButton>
        ) : null}
      </div>
    </div>
  );
}

function OauthText(props: ComponentProps<"span">) {
  return (
    <span
      className="text-xs px-1.5 py-0.5 bg-slate-900/20 rounded-md text-slate-900 dark:text-white dark:bg-white/20"
      {...props}
    />
  );
}
