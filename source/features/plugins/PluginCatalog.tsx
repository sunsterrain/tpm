import { PluginCatalogResults } from "./PluginCatalogResults.tsx";
import { PluginCatalogDetailHeader } from "./PluginCatalogDetailHeader.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ImportIcon } from "../../shared/icons/ImportIcon.tsx";
import { StoreSectionHeader } from "./PluginStoreElements.tsx";
import { pluginCatalog } from "./pluginsHelpers.ts";

import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { SplitButtonMenuButton } from "./SplitButtonMenuButton.tsx";

import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";

import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import type { Plugin } from "../../shared/types";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface PluginCatalogProps {
  onSelected: (pluginUUIDs: string[], value?: { openSettings: boolean }) => void;
  installedUUIDs: string[];
  showClientServerBadge?: boolean;
  onSelectSingleUUID: Dispatch<SetStateAction<string | null>>;
  allPlugins: Plugin[];
  showInternalPlugins?: boolean;
  onCreatePlugin: () => void;
  onImportPlugin: () => void;
  hideTitle?: boolean;
  headerLeading?: boolean;
  embedded?: boolean;
  searchQuery?: string;
  onDetailChange?: (value: boolean) => void;
  onAddNew?: MouseEventHandler<HTMLButtonElement>;
  locked?: boolean;
}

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
}: PluginCatalogProps) {
  const { i18n, _: translate } = useLingui();
  const [plugin, setPlugin] = useState<Plugin | null>(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState<string[]>([]);
  const [inputText, setInputText] = useState("");
  const activeQuery = searchQuery ?? inputText;
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const openPluginDetail = (plugin: Plugin | null) => {
    setPlugin(plugin);
    onDetailChange?.(!!plugin);
  };
  const notInstalledPlugins = pluginCatalog.filter((item) => !installedUUIDs.includes(item.uuid));
  const catalogItems = useMemo(
    () =>
      (isSelectingMultiple ? notInstalledPlugins : pluginCatalog)
        .filter((item) => !!showInternalPlugins || !item.internalPlugin)
        .filter(
          (item: any) =>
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
            onAddNew={onAddNew!}
            locked={locked}
          />
        </Column>
      )}
    </Column>
  );
}
