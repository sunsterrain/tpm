import { ModelSortButtons } from "./ModelSortButtons.tsx";
import { ModelListToolbar } from "./ModelListToolbar.tsx";
import { ModelBulkActions } from "./ModelBulkActions.tsx";

import { SortableItem } from "../../shared/ui/SortableItem.tsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";

import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Column } from "../../shared/ui/Column.tsx";

import { Dragging } from "../../shared/ui/Dragging.tsx";

import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.tsx";

import { ModelListItemDetails, ShowingText, SortAZColumn } from "./ModelListElements.tsx";
import { ModelListRow } from "./ModelListRow.tsx";
import { useListedModels } from "./useListedModels.ts";
import type { Model } from "../../shared/types";

interface ModelListProps {
  allModels: Model[];
  onToggleModelInstalled: (value: { modelID: string; enabled: boolean }) => void;
  onUpdateInstalledModelsOrder: (event: unknown[]) => void;
  defaultModel: string | string[];
  selectedModelID: string;
  onModelSelected: (event: Model) => void;
  onDeleteModels: (event: string[]) => void;
  updateModelSettingLoading?: boolean;
  showMoreActionButtons?: boolean;
  showToggleInstalled?: boolean;
  modelsWithCustomParams?: string[];
  modelsWithLimits?: any[];
  showModelSettingIndicators?: boolean;
}

export function ModelList({
  allModels,
  onToggleModelInstalled,
  onUpdateInstalledModelsOrder,
  defaultModel,
  selectedModelID,
  onModelSelected,
  onDeleteModels,
  updateModelSettingLoading,
  showMoreActionButtons = true,
  showToggleInstalled = true,
  modelsWithCustomParams = [],
  modelsWithLimits = [],
  showModelSettingIndicators = true,
}: ModelListProps) {
  const { i18n, _: translate }: any = useLingui();
  const [showHandle, setShowHandle] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const [selectedModelIDs, setSelectedModelIDs] = useState<Set<string>>(new Set());
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [openedModelOrder, setOpenedModelOrder] = useState<any[] | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const allModelIDs = useMemo(() => allModels.map((model) => model.id), [showHandle]);
  const matchingModels = allModels.filter((model) => !model.source && !model.system);
  const listedModels = useListedModels({
    isSelectingMultiple,
    matchingModels,
    searchText,
    showHandle,
    allModels,
    openedModelOrder,
    allModelIDs,
  });
  useEffect(() => {
    let timeoutID: any;
    if (isConfirmingDelete) {
      timeoutID = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 2000);
      return () => {
        clearTimeout(timeoutID);
      };
    }
  }, [isConfirmingDelete]);
  const selectedModelCount = selectedModelIDs.size;
  const handleDeleteModels = async () => {
    setIsDeleting(true);
    try {
      await onDeleteModels([...selectedModelIDs]);
      setSelectedModelIDs(new Set());
      setIsSelectingMultiple(false);
      setSearchText("");
    } catch (error) {
      toast.error(i18n._(somethingWentWrongMessage));
      console.error("Error while deleting models", error);
    } finally {
      setIsDeleting(false);
    }
  };
  const selectsOnClick = !showHandle;
  const defaultModelIDs = useMemo(
    () => (Array.isArray(defaultModel) ? defaultModel : [defaultModel]),
    [defaultModel],
  );
  return (
    <SortAZColumn>
      {showHandle ? (
        <ModelSortButtons
          setOpenedModelOrder={setOpenedModelOrder}
          allModels={allModels}
          setShowHandle={setShowHandle}
          openedModelOrder={openedModelOrder}
          onUpdateInstalledModelsOrder={onUpdateInstalledModelsOrder}
        />
      ) : (
        <Stack layout="column" gap="4">
          <ModelListToolbar
            searchText={searchText}
            setSearchText={setSearchText}
            updateModelSettingLoading={updateModelSettingLoading}
            showMoreActionButtons={showMoreActionButtons}
            setShowHandle={setShowHandle}
            setIsSelectingMultiple={setIsSelectingMultiple}
            setSelectedModelIDs={setSelectedModelIDs}
            matchingModels={matchingModels}
          />
          {isSelectingMultiple ? (
            <ModelBulkActions
              selectedModelCount={selectedModelCount}
              listedModels={listedModels}
              setSelectedModelIDs={setSelectedModelIDs}
              isDeleting={isDeleting}
              isConfirmingDelete={isConfirmingDelete}
              handleDeleteModels={handleDeleteModels}
              setIsConfirmingDelete={setIsConfirmingDelete}
              setIsSelectingMultiple={setIsSelectingMultiple}
            />
          ) : null}
        </Stack>
      )}
      {searchText && listedModels.length === 0 ? (
        <CenteredErrorNote antialiased tone="body">
          <Trans id="N89cp7" /* No models found for */ />
          {' "'}
          {searchText}"
        </CenteredErrorNote>
      ) : null}
      {listedModels.length > 0 ? (
        <ShowingText>
          <Trans id="g7jwTg" /* Showing */ /> {listedModels.length} <Trans id="BwJKBw" /* of */ />{" "}
          {allModels.length} <Trans id="1SZ1vp" /* models */ />
        </ShowingText>
      ) : null}
      <Dragging
        onDragEnd={({ active, over }) => {
          const modelIDs = listedModels.map((item) => item.id);
          const draggedIndex = modelIDs.findIndex((item) => item === active.id);
          const targetIndex = modelIDs.findIndex((item) => item === over.id);
          setOpenedModelOrder(arrayMove(modelIDs, draggedIndex, targetIndex));
        }}
      >
        <SortableContext items={listedModels} strategy={verticalListSortingStrategy}>
          <ModelListItemDetails space={showHandle ? "2" : undefined}>
            <Column data-element-id="models-list-list" fullWidth gap={showHandle ? "2" : "1"}>
              {listedModels.map((modelInfo) => {
                const showCustomParamsIndicator = modelsWithCustomParams.includes(modelInfo.id);
                const showLimitsIndicator = modelsWithLimits.includes(modelInfo.id);
                const isRecentlyReleased =
                  Date.now() - new Date(modelInfo.releaseDate).getTime() <= 604_800_000;
                return (
                  <SortableItem id={modelInfo.id} customHandlePosition={true} key={modelInfo.id}>
                    {({ listeners, attributes }) => (
                      <ModelListRow
                        showHandle={showHandle}
                        listeners={listeners}
                        attributes={attributes}
                        modelInfo={modelInfo}
                        isSelectingMultiple={isSelectingMultiple}
                        selectedModelIDs={selectedModelIDs}
                        selectedModelID={selectedModelID}
                        setSelectedModelIDs={setSelectedModelIDs}
                        selectsOnClick={selectsOnClick}
                        onModelSelected={onModelSelected}
                        isRecentlyReleased={isRecentlyReleased}
                        defaultModelIDs={defaultModelIDs}
                        showModelSettingIndicators={showModelSettingIndicators}
                        showCustomParamsIndicator={showCustomParamsIndicator}
                        showLimitsIndicator={showLimitsIndicator}
                        showToggleInstalled={showToggleInstalled}
                        onToggleModelInstalled={onToggleModelInstalled}
                        updateModelSettingLoading={updateModelSettingLoading}
                        translate={translate}
                      />
                    )}
                  </SortableItem>
                );
              })}
            </Column>
          </ModelListItemDetails>
        </SortableContext>
      </Dragging>
    </SortAZColumn>
  );
}
