import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { EmptyStateText } from "./ui/EmptyStateText.tsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { StoreItemCard } from "./ui/StoreItemCard.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { OauthText } from "./PluginCatalogElements.tsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { InstalledMark } from "./ui/InstalledMark.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { StoreInstallButton } from "./ui/StoreInstallButton.tsx";
import { AddToStoreCardButton } from "./PluginStoreElements.tsx";
import type { Dispatch, SetStateAction } from "react";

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
    <ContainerBox overflow="auto">
      {activeQuery && catalogItems.length === 0 ? (
        <EmptyStateText>
          <Trans id="DRof3a" /* No plugins found for */ />"{activeQuery}"
        </EmptyStateText>
      ) : null}
      <ResponsiveGrid
        data-element-id="plugins-store-list"
        columns={{
          base: 1,
          "@750": 2,
          "@1000": 3,
          "@1500": 4,
        }}
        gap={4}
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
            <SplitRow overflow="hidden" gap="4">
              <Row justify="start" gap="4" fullWidth>
                <Stack shrinkNone>
                  <PluginIcon plugin={plugin} size="medium" />
                </Stack>
                <Stack fullWidth space="1">
                  <Row justify="start" gap="1" wrapItems>
                    <Paragraph scale="sm" weight="semibold" lineClamp="2">
                      {plugin.title}
                    </Paragraph>
                    <Paragraph layout="rowStart" gap="1">
                      {plugin.authenticationType === "AUTH_TYPE_OAUTH" ? (
                        <OauthText data-tooltip-id="client-plugin-tooltip">OAuth</OauthText>
                      ) : null}
                    </Paragraph>
                  </Row>
                  <TwoLineDescription>
                    {(plugin.overviewMarkdown || "").replace(/^#(#?) .*\n/, "").substring(0, 100)}
                  </TwoLineDescription>
                </Stack>
              </Row>
              {isSelectingMultiple ? (
                <div
                  data-element-id="plugins-store-item-select-panel"
                  onClick={(event) => event.stopPropagation()}
                >
                  <LabeledCheckbox
                    data-element-id="plugins-store-item-checkbox"
                    checked={selectedUUIDs.includes(plugin.uuid)}
                    onChange={() => {
                      if (selectedUUIDs.includes(plugin.uuid)) {
                        setSelectedUUIDs((previousUUIDs) =>
                          previousUUIDs.filter((pluginUUID) => pluginUUID !== plugin.uuid),
                        );
                      } else {
                        setSelectedUUIDs((previousUUIDs) => [...previousUUIDs, plugin.uuid]);
                      }
                    }}
                  />
                </div>
              ) : null}
            </SplitRow>
            {isSelectingMultiple ? null : (
              <div>
                {installedUUIDs.includes(plugin.uuid) ? (
                  <InstalledMark>
                    <CheckIcon size="4" />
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
                    <Trans id="TKQ7K-" /* Install */ />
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
            <Trans id="ajKGnB" /* Add new plugin */ />
          </AddToStoreCardButton>
        ) : null}
      </ResponsiveGrid>
    </ContainerBox>
  );
}
