import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "./ui/EmptyStateText.jsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { StoreItemCard } from "./ui/StoreItemCard.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { OauthText } from "./PluginCatalogElements.jsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { InstalledMark } from "./ui/InstalledMark.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { StoreInstallButton } from "./ui/StoreInstallButton.jsx";
import { AddToStoreCardButton } from "./PluginStoreElements.jsx";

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
}) {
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
