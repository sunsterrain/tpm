import { ModelSortButtons } from "./ModelSortButtons.jsx";
import { ModelListToolbar } from "./ModelListToolbar.jsx";
import { ModelBulkActions } from "./ModelBulkActions.jsx";

import { SortableItem } from "../../shared/ui/SortableItem.jsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";

import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Column } from "../../shared/ui/Column.jsx";

import { Dragging } from "../../shared/ui/Dragging.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.jsx";

import { ModelListItemDetails, ShowingText, SortAZColumn } from "./ModelListElements.jsx";
import { ModelListRow } from "./ModelListRow.jsx";
import { useListedModels } from "./useListedModels.ts";

export function ModelList({
  allModels,
  onToggleModelInstalled,
  onUpdateInstalledModelsOrder,
  className,
  itemClassName,
  defaultModel,
  selectedModelID,
  onModelSelected,
  modelListClassName,
  onDeleteModels,
  updateModelSettingLoading,
  showMoreActionButtons = true,
  showToggleInstalled = true,
  modelsWithCustomParams = [],
  modelsWithLimits = [],
  showModelSettingIndicators = true,
}) {
  const { i18n, _: translate } = useLingui();
  const [showHandle, setShowHandle] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const [selectedModelIDs, setSelectedModelIDs] = useState(new Set());
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [openedModelOrder, setOpenedModelOrder] = useState(null);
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
    let timeoutID;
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
          <ModelListItemDetails
            space={showHandle ? "2" : undefined}
            className={joinClassNames(className)}
          >
            <Column
              data-element-id="models-list-list"
              fullWidth
              gap={showHandle ? "2" : "1"}
              className={joinClassNames(modelListClassName)}
            >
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
                        itemClassName={itemClassName}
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
