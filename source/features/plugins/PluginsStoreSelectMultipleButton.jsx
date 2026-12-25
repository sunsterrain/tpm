import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";
import { ImportIcon } from "../../shared/icons/ImportIcon.jsx";
import {
  AddToStoreCardButton,
  StoreSectionHeader,
  ExpandingSearchInput,
} from "./PluginStoreElements.jsx";
import { pluginCatalog } from "./pluginsHelpers.js";
import { PluginSettingTranslations } from "./PluginSettingTranslations.js";
import { PluginUserSettingsForm } from "./PluginUserSettingsForm.jsx";
import { PluginOverview } from "./PluginOAuthCredentialsForm.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { SplitButtonMenuButton } from "./SplitButtonMenuButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "../../shared/ui/common/EmptyStateText.jsx";
import { InstalledMark } from "../../shared/ui/text/InstalledMark.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { SquareToolbarButton } from "../../shared/ui/buttons/SquareToolbarButton.jsx";
import { StoreHeaderRow } from "../../shared/ui/layout/StoreHeaderRow.jsx";
import { StoreInstallButton } from "../../shared/ui/buttons/StoreInstallButton.jsx";
import { StoreItemCard } from "../../shared/ui/layout/StoreItemCard.jsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.jsx";
import {
  OauthText,
  PluginSettingsGrid,
} from "./PluginsStoreSelectMultipleButtonElements.jsx";

export function PluginsStoreSelectMultipleButton({
  onSelected,
  installedUUIDs,
  showClientServerBadge,
  onSelectSingleUUID,
  allPlugins,
  showInternalPlugins,
  onCreatePlugin,
  onImportPlugin,
  hideTitle = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}) {
  const { i18n, _: translate } = useLingui();
  const [plugin, setPlugin] = useState(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState([]);
  const [inputText, setInputText] = useState("");
  const searchQuery2 = searchQuery ?? inputText;
  const [showRow, setShowRow] = useState(false);
  const handleDetailChange = (plugin) => {
    setPlugin(plugin);
    onDetailChange?.(!!plugin);
  };
  const filtered = pluginCatalog.filter(
    (item) => !installedUUIDs.includes(item.uuid),
  );
  const items = useMemo(
    () =>
      (showRow ? filtered : pluginCatalog)
        .filter((item) => !!showInternalPlugins || !item.internalPlugin)
        .filter(
          (item) =>
            searchQuery2 === "" ||
            (item.title || "")
              .toLowerCase()
              .includes(searchQuery2.toLowerCase()) ||
            (item.description || "")
              .toLowerCase()
              .includes(searchQuery2.toLowerCase()),
        ),
    [searchQuery2, showRow, filtered, showInternalPlugins],
  );
  const options = onImportPlugin
    ? [
        {
          id: "import",
          label: <Trans id="mggkmp" /* Import plugin */ />,
          Icon: ImportIcon,
          onClick: onImportPlugin,
        },
      ]
    : [];
  const buttonNode = (
    <SquareToolbarButton
      data-element-id="plugins-store-select-multiple-button"
      type="button"
      onClick={() => setShowRow(true)}
      data-tooltip-id="global"
      data-tooltip-content={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </SquareToolbarButton>
  );
  const splitButtonMenuButtonNode = onCreatePlugin ? (
    <SplitButtonMenuButton
      data-element-id="plugins-store-create-plugin-button"
      onClick={() => onCreatePlugin()}
      items={options}
      className="sm:w-fit w-full max-w-sm whitespace-nowrap"
    >
      <SmallPlusIcon />
      <span>
        <Trans id="75P1u8" /* Create plugin */ />
      </span>
    </SplitButtonMenuButton>
  ) : null;
  return (
    <Column
      fullHeight={!(embedded && !plugin)}
      minHeightZero={!(embedded && !plugin)}
    >
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="ohUJJM" /* Plugins */ />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <>
            <ExpandingSearchInput
              data-element-id="plugins-store-search-input"
              type="search"
              placeholder={translate({
                id: "A1taO8" /* Search */,
              })}
              value={searchQuery2}
              onChange={(event) => setInputText(event.target.value)}
              containerClassName={joinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {buttonNode}
            {splitButtonMenuButtonNode}
          </>
        )}
      </StoreSectionHeader>
      {plugin ? (
        <Column grow minHeightZero>
          <StoreHeaderRow pt={headerLeading ? "4" : undefined}>
            <Row gap="2" textSize="base">
              <LinkButton
                data-element-id="plugins-store-back-button"
                onClick={() => handleDetailChange(null)}
                variant="linkMuted"
              >
                <Trans id="ohUJJM" /* Plugins */ />
              </LinkButton>
              <Text tone="body">/</Text>
              <Row justify="start" gap="2">
                <PluginIcon plugin={plugin} size="small" />
                <Paragraph tone="strong" weight="semibold">
                  {plugin.title}
                </Paragraph>
              </Row>
            </Row>
            <ThemedButton
              data-element-id="plugins-store-detail-install-button"
              onClick={() => {
                onSelected([plugin.uuid], {
                  openSettings: true,
                });
                setSelectedUUIDs([]);
                handleDetailChange(null);
              }}
              type="submit"
              theme="slate"
            >
              <SmallPlusIcon />
              <Trans id="TKQ7K-" /* Install */ />
            </ThemedButton>
          </StoreHeaderRow>
          <PluginSettingsGrid
            columns={{
              base: 1,
              sm: 2,
            }}
          >
            <PluginOverview plugin={plugin} />
            <div>
              <Stack textSize="xl" weight="semibold">
                <Trans id="xWsR91" /* Plugin settings */ />
              </Stack>
              <PluginUserSettingsForm
                entries={{}}
                onSave={() => {}}
                userSettings={plugin.userSettings?.map((userSetting) =>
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
          </PluginSettingsGrid>
        </Column>
      ) : (
        <Column grow overflow="yAuto" minHeightZero scrollbar gap="4">
          {showRow ? (
            <Row gap="8">
              <LabeledCheckbox
                data-element-id="plugins-store-select-all-checkbox"
                checked={selectedUUIDs?.length === items.length}
                onChange={() => {
                  if (selectedUUIDs?.length === items.length) {
                    setSelectedUUIDs([]);
                  } else {
                    setSelectedUUIDs(items.map((item) => item.uuid));
                  }
                }}
                label={translate({
                  id: "wgNoIs" /* Select all */,
                })}
              />
              <CenteredRow gap="2" nowrap>
                <ThemedButton
                  data-element-id="plugins-store-install-selected-button"
                  onClick={() => {
                    onSelected(selectedUUIDs);
                    setSelectedUUIDs([]);
                    setShowRow(false);
                  }}
                  type="submit"
                  disabled={selectedUUIDs.length === 0}
                  theme="green"
                >
                  <span>
                    <Trans id="TKQ7K-" /* Install */ />
                    {" ("}
                    {selectedUUIDs.length})
                  </span>
                </ThemedButton>
                <ThemedButton
                  data-element-id="plugins-store-cancel-selection-button"
                  onClick={() => {
                    setSelectedUUIDs([]);
                    setShowRow(false);
                  }}
                  type="submit"
                  theme="white"
                >
                  <span>
                    <Trans id="dEgA5A" /* Cancel */ />
                  </span>
                </ThemedButton>
              </CenteredRow>
            </Row>
          ) : null}
          <ContainerBox overflow="auto">
            {searchQuery2 && items.length === 0 ? (
              <EmptyStateText>
                <Trans id="DRof3a" /* No plugins found for */ />"{searchQuery2}"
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
              {items.map((plugin) => (
                <StoreItemCard
                  data-element-id="plugins-store-item"
                  data-element-key={plugin.uuid}
                  onClick={() => {
                    if (allPlugins && installedUUIDs.includes(plugin.uuid)) {
                      const found = allPlugins.find(
                        (allPlugin) =>
                          allPlugin.sourceUUID === plugin.uuid ||
                          allPlugin.uuid === plugin.uuid,
                      );
                      if (found?.isOrgPlugin) {
                        onSelectSingleUUID(plugin.uuid);
                      } else {
                        onSelectSingleUUID(found.uuid);
                      }
                    } else handleDetailChange(plugin);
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
                              <OauthText data-tooltip-id="client-plugin-tooltip">
                                OAuth
                              </OauthText>
                            ) : null}
                          </Paragraph>
                        </Row>
                        <TwoLineDescription>
                          {(plugin.overviewMarkdown || "")
                            .replace(/^#(#?) .*\n/, "")
                            .substring(0, 100)}
                        </TwoLineDescription>
                      </Stack>
                    </Row>
                    {showRow ? (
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
                                previousUUIDs.filter(
                                  (pluginUUID) => pluginUUID !== plugin.uuid,
                                ),
                              );
                            } else {
                              setSelectedUUIDs((previousUUIDs) => [
                                ...previousUUIDs,
                                plugin.uuid,
                              ]);
                            }
                          }}
                        />
                      </div>
                    ) : null}
                  </SplitRow>
                  {showRow ? null : (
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
                            handleDetailChange(null);
                          }}
                        >
                          <Trans id="TKQ7K-" /* Install */ />
                        </StoreInstallButton>
                      )}
                    </div>
                  )}
                </StoreItemCard>
              ))}
              {onAddNew && !showRow ? (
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
        </Column>
      )}
    </Column>
  );
}
