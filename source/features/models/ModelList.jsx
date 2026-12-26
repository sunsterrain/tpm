import { tooltip } from "../../shared/ui/tooltip.js";
import { SelectableModelItem } from "./SelectableModelItem.jsx";
import { ModelSortButtons } from "./ModelSortButtons.jsx";
import { ModelListToolbar } from "./ModelListToolbar.jsx";
import { ModelBulkActions } from "./ModelBulkActions.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";

import { LazyRenderContainer } from "../../shared/ui/LazyRenderContainer.jsx";
import { SortableItem } from "../../shared/ui/SortableItem.jsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

import { filterByTitleSearch } from "../../shared/utils/text.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";

import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Handle, Dragging } from "../../shared/ui/Dragging.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

import { CenteredErrorNote } from "../../shared/ui/layout/CenteredErrorNote.jsx";

import {
  ModelListItemDetails,
  ModelsListModelItem,
  ShowingText,
  SortAZColumn,
} from "./ModelListElements.jsx";

function getModelListItemClassName({
  isSelectingMultiple,
  selectedModelIDs,
  modelInfo,
  showHandle,
  selectedModelID,
}) {
  if (isSelectingMultiple)
    return selectedModelIDs.has(modelInfo.id)
      ? "bg-slate-900/20 dark:bg-white/20"
      : "hover:bg-gray-100 text-gray-900 dark:text-white dark:hover:bg-zinc-900";
  if (showHandle) return "shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab";
  if (selectedModelID === modelInfo.id) return "bg-slate-900/20 dark:bg-white/20";
  return " hover:bg-slate-900/10 dark:hover:bg-white/20";
}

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
  const listedModels = useMemo(() => {
    if (isSelectingMultiple) return filterByTitleSearch(matchingModels, searchText);
    if (showHandle) {
      const matchingModels = allModels.filter((model) => model.installed);
      if (openedModelOrder) {
        matchingModels.sort(
          (left, right) => openedModelOrder.indexOf(left.id) - openedModelOrder.indexOf(right.id),
        );
      }
      return matchingModels;
    }
    return filterByTitleSearch(
      [...allModels].sort(
        (left, right) => allModelIDs.indexOf(left.id) - allModelIDs.indexOf(right.id),
      ),
      searchText,
    );
  }, [
    allModels,
    searchText,
    isSelectingMultiple,
    matchingModels,
    showHandle,
    openedModelOrder,
    allModelIDs,
  ]);
  useEffect(() => {
    let timeoutID;
    if (isConfirmingDelete) {
      timeoutID = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 2e3);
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
  const getDefaultModel = useMemo(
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
                  Date.now() - new Date(modelInfo.releaseDate).getTime() <= 6048e5;
                return (
                  <SortableItem id={modelInfo.id} customHandlePosition={true} key={modelInfo.id}>
                    {({ listeners, attributes }) => (
                      <div
                        {...(showHandle
                          ? {
                              ...listeners,
                              ...attributes,
                            }
                          : {})}
                      >
                        <LazyRenderContainer minHeight={56}>
                          <ModelsListModelItem
                            data-element-id="models-list-model-item"
                            data-element-key={modelInfo.id}
                            className={joinClassNames(
                              itemClassName,
                              getModelListItemClassName({
                                isSelectingMultiple,
                                selectedModelIDs,
                                modelInfo,
                                showHandle,
                                selectedModelID,
                              }),
                            )}
                          >
                            {isSelectingMultiple ? (
                              <LabeledCheckbox
                                data-element-id="models-list-model-checkbox"
                                id={`checkbox-${modelInfo.id}`}
                                type="checkbox"
                                checked={selectedModelIDs.has(modelInfo.id)}
                                containerClassName="relative z-10"
                                onChange={() => {
                                  setSelectedModelIDs((previousState) => {
                                    const previousStateSet = new Set(previousState);
                                    if (previousState.has(modelInfo.id)) {
                                      previousStateSet.delete(modelInfo.id);
                                    } else {
                                      previousStateSet.add(modelInfo.id);
                                    }
                                    return previousStateSet;
                                  });
                                }}
                              />
                            ) : null}
                            <SelectableModelItem
                              selectsOnClick={selectsOnClick}
                              isSelectingMultiple={isSelectingMultiple}
                              onModelSelected={onModelSelected}
                              modelInfo={modelInfo}
                              isRecentlyReleased={isRecentlyReleased}
                              getDefaultModel={getDefaultModel}
                              showModelSettingIndicators={showModelSettingIndicators}
                              showCustomParamsIndicator={showCustomParamsIndicator}
                              showLimitsIndicator={showLimitsIndicator}
                            />
                            <Row
                              position="relative"
                              spaceX="2"
                              ms="auto"
                              clickThrough={isSelectingMultiple}
                            >
                              {showHandle ? (
                                <Handle className="w-5 h-5" />
                              ) : showToggleInstalled ? (
                                <ConfigurableToggleSwitch
                                  data-element-id="models-list-model-installed-toggle"
                                  enabled={modelInfo.installed}
                                  setEnabled={() => {
                                    if (modelInfo.installed) {
                                      onToggleModelInstalled({
                                        modelID: modelInfo.id,
                                        enabled: false,
                                      });
                                    } else {
                                      onToggleModelInstalled({
                                        modelID: modelInfo.id,
                                        enabled: true,
                                      });
                                    }
                                  }}
                                  locked={
                                    isSelectingMultiple ||
                                    updateModelSettingLoading ||
                                    (getDefaultModel.includes(modelInfo?.id) && modelInfo.installed)
                                  }
                                  {...tooltip(
                                    getDefaultModel.includes(modelInfo?.id) && modelInfo.installed
                                      ? translate({
                                          id: "t620--" /* You can't disable the default model */,
                                        })
                                      : null,
                                  )}
                                />
                              ) : null}
                            </Row>
                          </ModelsListModelItem>
                        </LazyRenderContainer>
                      </div>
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
