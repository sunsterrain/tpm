import { PluginCatalogResults } from "./PluginCatalogResults.jsx";
import { PluginCatalogDetailHeader } from "./PluginCatalogDetailHeader.jsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.jsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ImportIcon } from "../../shared/icons/ImportIcon.jsx";
import { StoreSectionHeader } from "./PluginStoreElements.jsx";
import { pluginCatalog } from "./pluginsHelpers.js";

import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { SplitButtonMenuButton } from "./SplitButtonMenuButton.jsx";

import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";

export function PluginCatalog({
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
  const activeQuery = searchQuery ?? inputText;
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const openPluginDetail = (plugin) => {
    setPlugin(plugin);
    onDetailChange?.(!!plugin);
  };
  const notInstalledPlugins = pluginCatalog.filter((item) => !installedUUIDs.includes(item.uuid));
  const catalogItems = useMemo(
    () =>
      (isSelectingMultiple ? notInstalledPlugins : pluginCatalog)
        .filter((item) => !!showInternalPlugins || !item.internalPlugin)
        .filter(
          (item) =>
            activeQuery === "" ||
            (item.title || "").toLowerCase().includes(activeQuery.toLowerCase()) ||
            (item.description || "").toLowerCase().includes(activeQuery.toLowerCase()),
        ),
    [activeQuery, isSelectingMultiple, notInstalledPlugins, showInternalPlugins],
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
  const selectMultipleButton = (
    <SelectMultipleButton
      elementId="plugins-store-select-multiple-button"
      onClick={() => setIsSelectingMultiple(true)}
    />
  );
  const createPluginButton = onCreatePlugin ? (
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
    <Column fullHeight={!(embedded && !plugin)} minHeightZero={!(embedded && !plugin)}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="ohUJJM" /* Plugins */ />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <>
            <StoreSearchInput
              elementId="plugins-store-search-input"
              searchText={activeQuery}
              onSearchTextChange={setInputText}
              hideTitle={hideTitle}
            />
            {selectMultipleButton}
            {createPluginButton}
          </>
        )}
      </StoreSectionHeader>
      {plugin ? (
        <PluginCatalogDetailHeader
          headerLeading={headerLeading}
          openPluginDetail={openPluginDetail}
          plugin={plugin}
          onSelected={onSelected}
          setSelectedUUIDs={setSelectedUUIDs}
        />
      ) : (
        <Column grow overflow="yAuto" minHeightZero scrollbar gap="4">
          {isSelectingMultiple ? (
            <Row gap="8">
              <LabeledCheckbox
                data-element-id="plugins-store-select-all-checkbox"
                checked={selectedUUIDs?.length === catalogItems.length}
                onChange={() => {
                  if (selectedUUIDs?.length === catalogItems.length) {
                    setSelectedUUIDs([]);
                  } else {
                    setSelectedUUIDs(catalogItems.map((item) => item.uuid));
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
                    setIsSelectingMultiple(false);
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
                    setIsSelectingMultiple(false);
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
          <PluginCatalogResults
            activeQuery={activeQuery}
            catalogItems={catalogItems}
            allPlugins={allPlugins}
            installedUUIDs={installedUUIDs}
            onSelectSingleUUID={onSelectSingleUUID}
            openPluginDetail={openPluginDetail}
            isSelectingMultiple={isSelectingMultiple}
            selectedUUIDs={selectedUUIDs}
            setSelectedUUIDs={setSelectedUUIDs}
            onSelected={onSelected}
            onAddNew={onAddNew}
            locked={locked}
          />
        </Column>
      )}
    </Column>
  );
}
