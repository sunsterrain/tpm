import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { ImportIcon } from "../icons/ImportIcon.jsx";
import {
  pluginCatalog,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
} from "../Plugins.jsx";
import { PluginSettingTranslations } from "../plugins/PluginSettingTranslations.jsx";
import { PluginUserSettingsForm } from "../plugins/PluginUserSettingsForm.jsx";
import { PluginOverview } from "../plugins/PluginOAuthCredentialsForm.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { SplitButtonMenuButton } from "./SplitButtonMenuButton.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { EmptyStateText } from "../components/common/EmptyStateText.jsx";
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
  const [text, setText] = useState("");
  const searchQuery2 = searchQuery ?? text;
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
  const createOptions = onImportPlugin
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
    <Button
      data-element-id="plugins-store-select-multiple-button"
      type="button"
      onClick={() => setShowRow(true)}
      variant="menu"
      rounded="xl"
      layout="rowCenter"
      transition="colors"
      box="square"
      noShrink
      className="h-10"
      data-tooltip-id="global"
      data-tooltip-content={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </Button>
  );
  const splitButtonMenuButtonNode = onCreatePlugin ? (
    <SplitButtonMenuButton
      data-element-id="plugins-store-create-plugin-button"
      onClick={() => onCreatePlugin()}
      items={createOptions}
      className="sm:w-fit w-full max-w-sm whitespace-nowrap"
    >
      <PlusIcon className="w-4 h-4 shrink-0" />
      <span>
        <Trans id="75P1u8" /* Create plugin */ />
      </span>
    </SplitButtonMenuButton>
  ) : null;
  return (
    <Column
      className={joinClassNames(embedded && !plugin ? "" : "h-full min-h-0")}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="ohUJJM" /* Plugins */ />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <>
            <SearchExpandButtonView
              data-element-id="plugins-store-search-input"
              type="search"
              placeholder={translate({
                id: "A1taO8" /* Search */,
              })}
              value={searchQuery2}
              onChange={(event) => setText(event.target.value)}
              containerClassName={joinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {buttonNode}
            {splitButtonMenuButtonNode}
          </>
        )}
      </LeadingHiddenView>
      {plugin ? (
        <Column grow minHeightZero>
          <WrappingRow
            align="center"
            justify="between"
            gap="2"
            noShrink
            pb="4"
            className={joinClassNames(headerLeading ? "pt-4" : "")}
          >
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
              <PlusIcon className="w-4 h-4 shrink-0" />
              <Trans id="TKQ7K-" /* Install */ />
            </ThemedButton>
          </WrappingRow>
          <ResponsiveGrid
            columns={{
              base: 1,
              sm: 2,
            }}
            gap={4}
            grow
            minHeightZero
            overflow="yAuto"
            scrollbar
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
          </ResponsiveGrid>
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
              <CenteredRow gap="2" className="whitespace-nowrap">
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
                <Row
                  data-element-id="plugins-store-item"
                  data-element-key={plugin.uuid}
                  padding="4"
                  gap="2"
                  rounded="xl"
                  bordered
                  className="border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20"
                  group
                  cursor="pointer"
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
                          <Paragraph
                            scale="sm"
                            weight="semibold"
                            className="line-clamp-2"
                          >
                            {plugin.title}
                          </Paragraph>
                          <Paragraph layout="rowStart" gap="1">
                            {plugin.authenticationType === "AUTH_TYPE_OAUTH" ? (
                              <Text
                                data-tooltip-id="client-plugin-tooltip"
                                scale="xs"
                                px="1.5"
                                py="0.5"
                                className="bg-slate-900/20"
                                rounded="md"
                                tone="strong"
                                extraClassName="dark:bg-white/20"
                              >
                                OAuth
                              </Text>
                            ) : null}
                          </Paragraph>
                        </Row>
                        <div className="font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {(plugin.overviewMarkdown || "")
                            .replace(/^#(#?) .*\n/, "")
                            .substring(0, 100)}
                        </div>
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
                        <Paragraph
                          tone="success"
                          className="dark:text-green-400"
                          layout="row"
                          extraClassName="justify-center"
                          gap="2"
                        >
                          <CheckIcon className="w-4 h-4" />
                        </Paragraph>
                      ) : (
                        <Button
                          data-element-id="plugins-store-item-install-button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelected([plugin.uuid], {
                              openSettings: true,
                            });
                            setSelectedUUIDs([]);
                            handleDetailChange(null);
                          }}
                          mutedWhenDisabled
                          rounded="lg"
                          weight="semibold"
                          layout="rowCenter"
                          gap="2"
                          scale="sm"
                          padding="narrow"
                          border
                          className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 h-9"
                        >
                          <Trans id="TKQ7K-" /* Install */ />
                        </Button>
                      )}
                    </div>
                  )}
                </Row>
              ))}
              {onAddNew && !showRow ? (
                <PluginsView
                  data-element-id="plugins-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked}
                >
                  <Trans id="ajKGnB" /* Add new plugin */ />
                </PluginsView>
              ) : null}
            </ResponsiveGrid>
          </ContainerBox>
        </Column>
      )}
    </Column>
  );
}
