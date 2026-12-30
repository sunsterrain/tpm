import { StoreSelectionBar } from "./ui/StoreSelectionBar.tsx";
import { PluginCatalogResults } from "./PluginCatalogResults.tsx";
import { PluginCatalogDetailHeader } from "./PluginCatalogDetailHeader.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { ImportIcon } from "../../shared/icons/ImportIcon.tsx";
import { StoreSectionHeader } from "./PluginStoreElements.tsx";
import { pluginCatalog } from "./pluginsHelpers.ts";

import { Trans } from "@lingui/react";
import {
  useMemo,
  useState,
  type Dispatch,
  type MouseEventHandler,
  type SetStateAction,
} from "react";
import { SplitButtonMenuButton } from "./SplitButtonMenuButton.tsx";

import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import type { Plugin } from "../../shared/types";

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
          label: <Trans id="Import plugin" />,
          Icon: ImportIcon,
          onClick: onImportPlugin,
        },
      ]
    : [];
  const stopSelecting = () => {
    setSelectedUUIDs([]);
    setIsSelectingMultiple(false);
  };
  return (
    <div className={`flex flex-col ${embedded && !plugin ? "" : "h-full min-h-0"}`}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="Plugins" />}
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
            <SelectMultipleButton
              elementId="plugins-store-select-multiple-button"
              onClick={() => setIsSelectingMultiple(true)}
            />
            {onCreatePlugin ? (
              <SplitButtonMenuButton
                data-element-id="plugins-store-create-plugin-button"
                onClick={() => onCreatePlugin()}
                items={options}
                className="sm:w-fit w-full max-w-sm whitespace-nowrap"
              >
                <SmallPlusIcon />
                <span>
                  <Trans id="Create plugin" />
                </span>
              </SplitButtonMenuButton>
            ) : null}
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
        <div className="flex flex-col flex-1 overflow-y-auto min-h-0 custom-scrollbar gap-4">
          {isSelectingMultiple ? (
            <StoreSelectionBar
              elementIds={{
                selectAll: "plugins-store-select-all-checkbox",
                install: "plugins-store-install-selected-button",
                cancel: "plugins-store-cancel-selection-button",
              }}
              areAllSelected={selectedUUIDs.length === catalogItems.length}
              onToggleAll={() =>
                setSelectedUUIDs(
                  selectedUUIDs.length === catalogItems.length
                    ? []
                    : catalogItems.map((item) => item.uuid),
                )
              }
              installLabel={
                <span>
                  <Trans id="Install" />
                  {" ("}
                  {selectedUUIDs.length})
                </span>
              }
              canInstall={selectedUUIDs.length > 0}
              onInstall={() => {
                onSelected(selectedUUIDs);
                stopSelecting();
              }}
              onCancel={stopSelecting}
              buttonType="submit"
            />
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
        </div>
      )}
    </div>
  );
}
