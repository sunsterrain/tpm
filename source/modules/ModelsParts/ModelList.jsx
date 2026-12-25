import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { SortableItem } from "../ui/SortableItem.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";

import { SearchInput } from "../ui/SearchInput.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import {
  somethingWentWrongMessage,
  SortDescendingIcon,
  ShowCustomParamsIndicatorShowLimitsIndicatorView,
} from "../Models.jsx";
import { ModelCapabilityIndicators } from "../providers/ModelCapabilityIndicators.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { MenuItem } from "@headlessui/react";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";

import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";

import { Dragging as SharedDragging, Handle } from "../Dragging.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";

import { BulkActionsTrigger } from "../components/buttons/BulkActionsTrigger.jsx";
import { CenteredErrorNote } from "../components/layout/CenteredErrorNote.jsx";
import { ListActionMenuItem } from "../components/buttons/ListActionMenuItem.jsx";
import { MenuDotsIcon } from "../components/icons/MenuDotsIcon.jsx";
import { MoreActionsPanel } from "../components/menus/MoreActionsPanel.jsx";
import { MoreActionsTrigger } from "../components/buttons/MoreActionsTrigger.jsx";
import { ScrollingMenuPanel } from "../components/menus/ScrollingMenuPanel.jsx";
import { SelectionCountBadge } from "../components/text/SelectionCountBadge.jsx";
import {
  ModelEnabledMark,
  ModelListItemDetails,
  ModelListTitle,
  ModelsListBulkDeleteMenuItem,
  ModelsListModelItem,
  ModelsListModelSelect,
  NewModelTag,
  ShowingText,
  SortAZColumn,
  SortAZSection,
} from "./ModelListElements.jsx";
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
  const [showLabeledCheckbox, setShowLabeledCheckbox] = useState(false);
  const [selectedModelIDs, setSelectedModelIDs] = useState(new Set());
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [ids, setIds] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const allModelIDs = useMemo(
    () => allModels.map((model) => model.id),
    [showHandle],
  );
  const filtered = allModels.filter((model) => !model.source && !model.system);
  const items = useMemo(() => {
    if (showLabeledCheckbox) return filterByTitleSearch(filtered, searchText);
    if (showHandle) {
      const filtered = allModels.filter((model) => model.installed);
      if (ids) {
        filtered.sort(
          (left, right) => ids.indexOf(left.id) - ids.indexOf(right.id),
        );
      }
      return filtered;
    }
    return filterByTitleSearch(
      [...allModels].sort(
        (left, right) =>
          allModelIDs.indexOf(left.id) - allModelIDs.indexOf(right.id),
      ),
      searchText,
    );
  }, [
    allModels,
    searchText,
    showLabeledCheckbox,
    filtered,
    showHandle,
    ids,
    allModelIDs,
  ]);
  useEffect(() => {
    let setTimeoutResult;
    if (isConfirmingDelete) {
      setTimeoutResult = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 2e3);
      return () => {
        clearTimeout(setTimeoutResult);
      };
    }
  }, [isConfirmingDelete]);
  const size = selectedModelIDs.size;
  const handleDeleteModels = async () => {
    setIsDeleting(true);
    try {
      await onDeleteModels([...selectedModelIDs]);
      setSelectedModelIDs(new Set());
      setShowLabeledCheckbox(false);
      setSearchText("");
    } catch (error) {
      toast.error(i18n._(somethingWentWrongMessage));
      console.error("Error while deleting models", error);
    } finally {
      setIsDeleting(false);
    }
  };
  const isMissing = !showHandle;
  const getDefaultModel = useMemo(
    () => (Array.isArray(defaultModel) ? defaultModel : [defaultModel]),
    [defaultModel],
  );
  return (
    <SortAZColumn>
      {showHandle ? (
        <SortAZSection>
          <ThemedButton
            data-element-id="models-list-sort-by-name-button"
            onClick={() => {
              setIds(
                allModels
                  .filter((model) => model.installed)
                  .sort((left, right) =>
                    (left.title || "").localeCompare(
                      right.title || "",
                      undefined,
                      {
                        numeric: true,
                        sensitivity: "base",
                      },
                    ),
                  )
                  .map((item) => item.id),
              );
            }}
            theme="light-slate"
            className="me-auto"
          >
            <SortDescendingIcon className="w-5 h-5 shrink-0" />
            <Text nowrap>
              <Trans id="1_ytlt" /* Sort A–Z */ />
            </Text>
          </ThemedButton>
          <ConfirmationButton
            data-element-id="models-list-sort-reset-button"
            onConfirmed={() => {
              setIds(null);
              setShowHandle(false);
            }}
            hoverFill="redPressed"
            rounded="xl"
            weight="semibold"
            padding="wide"
            antialiased
            tone="white"
            fill="redStrong"
            h="10"
            confirmText={() => (
              <span
                data-tooltip-id="global"
                data-tooltip-content={translate({
                  id: "GdhD7H" /* Click again to confirm */,
                })}
              >
                <Trans id="Aqw8Kb" /* Sure? */ />
              </span>
            )}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ConfirmationButton>
          <ThemedButton
            data-element-id="models-list-sort-save-button"
            onClick={async () => {
              if (ids) {
                await onUpdateInstalledModelsOrder(ids);
              }
              setIds(null);
              setShowHandle(false);
            }}
            theme="slate"
            size="size10"
          >
            <Trans id="DPfwMq" /* Done */ />
          </ThemedButton>
        </SortAZSection>
      ) : (
        <Stack layout="column" gap="4">
          <CenteredRow gap="1">
            <SearchInput
              data-element-id="models-list-search-input"
              type="search"
              placeholder={translate({
                id: "YIix5Y" /* Search... */,
              })}
              containerClassName="w-full"
              value={searchText}
              autoComplete="off"
              onChange={(event) => setSearchText(event.target.value)}
              disabled={updateModelSettingLoading}
            />
            {searchText || !showMoreActionButtons ? null : (
              <Dropdown
                data-element-id="models-list-more-actions-menu"
                position="relative"
                layout="block"
                joined
              >
                {({ open }) => (
                  <>
                    <MoreActionsTrigger
                      data-element-id="models-list-more-actions-menu-button"
                      fill={open ? "slateGlassStrong" : undefined}
                      disabled={updateModelSettingLoading}
                    >
                      <ScreenReaderText>
                        <Trans id="aR3Jrq" /* Open options */ />
                      </ScreenReaderText>
                      <MenuDotsIcon />
                    </MoreActionsTrigger>
                    <MoreActionsPanel
                      data-element-id="models-list-more-actions-menu-items"
                      modal={false}
                    >
                      <MenuItem>
                        <ListActionMenuItem
                          data-element-id="models-list-reorder-menu-item"
                          onClick={() => {
                            setShowHandle(true);
                            setSearchText("");
                          }}
                        >
                          <SortDescendingIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="toJdZA" /* Reorder */ />
                          </Text>
                        </ListActionMenuItem>
                      </MenuItem>
                      <MenuItem>
                        <ListActionMenuItem
                          data-element-id="models-list-bulk-select-menu-item"
                          onClick={() => {
                            setShowLabeledCheckbox(true);
                            setSelectedModelIDs(new Set());
                          }}
                          disabled={!filtered.length}
                        >
                          <ListLayoutIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="knMzjB" /* Bulk action */ />
                          </Text>
                        </ListActionMenuItem>
                      </MenuItem>
                    </MoreActionsPanel>
                  </>
                )}
              </Dropdown>
            )}
          </CenteredRow>
          {showLabeledCheckbox ? (
            <Row justify="end" gap="2">
              <LabeledCheckbox
                data-element-id="models-list-select-all-checkbox"
                checked={size === items.length}
                onChange={(event) => {
                  if (event.target.checked) {
                    setSelectedModelIDs(new Set(items.map((item) => item.id)));
                  } else {
                    setSelectedModelIDs(new Set());
                  }
                }}
                disabled={isDeleting}
              />
              <Dropdown
                data-element-id="models-list-bulk-action-menu"
                grow="fillMinZero"
                position="relative"
                fullWidth
                key="bulk-action-menu"
              >
                <BulkActionsTrigger
                  data-element-id="models-list-bulk-action-menu-button"
                  disabled={!size || isDeleting}
                >
                  <InlineRow gap="2" px="2" minZero>
                    <Text truncate>
                      <Trans id="knMzjB" /* Bulk action */ />
                    </Text>
                    <SelectionCountBadge noShrink>
                      <span>{size}</span>
                    </SelectionCountBadge>
                  </InlineRow>
                  <Text padding="0.5">
                    <ChevronDownIcon className="w-5 h-5" />
                  </Text>
                </BulkActionsTrigger>
                <ScrollingMenuPanel
                  data-element-id="models-list-bulk-action-menu-items"
                  gap="2"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <ModelsListBulkDeleteMenuItem
                        data-element-id="models-list-bulk-delete-menu-item"
                        onClickCapture={(event) => {
                          if (isConfirmingDelete) handleDeleteModels();
                          else {
                            event.stopPropagation();
                            setIsConfirmingDelete(true);
                          }
                        }}
                        className={joinClassNames(
                          "hover:bg-red-600 active:bg-red-600/25",
                          focus ? "bg-red-600 text-white" : "text-red-500",
                          isConfirmingDelete && "!bg-red-500 text-white",
                        )}
                        disabled={isDeleting}
                      >
                        <span className="ps-0.5">
                          <TrashIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span>
                          {isConfirmingDelete ? (
                            <Trans id="Aqw8Kb" /* Sure? */ />
                          ) : (
                            <Trans id="cnGeoo" /* Delete */ />
                          )}
                        </span>
                      </ModelsListBulkDeleteMenuItem>
                    )}
                  </MenuItem>
                </ScrollingMenuPanel>
              </Dropdown>
              <SidebarThemedIconButton
                data-element-id="models-list-bulk-action-close-button"
                onClick={() => {
                  setShowLabeledCheckbox(false);
                  setSelectedModelIDs(new Set());
                }}
                icon={CloseIcon}
                followSidebarTheme={false}
                disabled={isDeleting}
              />
            </Row>
          ) : null}
        </Stack>
      )}
      {searchText && items.length === 0 ? (
        <CenteredErrorNote antialiased tone="body">
          <Trans id="N89cp7" /* No models found for */ />
          {' "'}
          {searchText}"
        </CenteredErrorNote>
      ) : null}
      {items.length > 0 ? (
        <ShowingText>
          <Trans id="g7jwTg" /* Showing */ /> {items.length}{" "}
          <Trans id="BwJKBw" /* of */ /> {allModels.length}{" "}
          <Trans id="1SZ1vp" /* models */ />
        </ShowingText>
      ) : null}
      <SharedDragging
        onDragEnd={({ active, over }) => {
          const mapped = items.map((item) => item.id);
          const index = mapped.findIndex((item) => item === active.id);
          const mappedIndex = mapped.findIndex((item) => item === over.id);
          setIds(arrayMove(mapped, index, mappedIndex));
        }}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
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
              {items.map((modelInfo) => {
                const showCustomParamsIndicator =
                  modelsWithCustomParams.includes(modelInfo.id);
                const showLimitsIndicator = modelsWithLimits.includes(
                  modelInfo.id,
                );
                const matches =
                  Date.now() - new Date(modelInfo.releaseDate).getTime() <=
                  6048e5;
                return (
                  <SortableItem
                    id={modelInfo.id}
                    customHandlePosition={true}
                    key={modelInfo.id}
                  >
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
                              showLabeledCheckbox
                                ? selectedModelIDs.has(modelInfo.id)
                                  ? "bg-slate-900/20 dark:bg-white/20"
                                  : "hover:bg-gray-100 text-gray-900 dark:text-white dark:hover:bg-zinc-900"
                                : showHandle
                                  ? "shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab"
                                  : selectedModelID === modelInfo.id
                                    ? "bg-slate-900/20 dark:bg-white/20"
                                    : " hover:bg-slate-900/10 dark:hover:bg-white/20",
                            )}
                          >
                            {showLabeledCheckbox ? (
                              <LabeledCheckbox
                                data-element-id="models-list-model-checkbox"
                                id={`checkbox-${modelInfo.id}`}
                                type="checkbox"
                                checked={selectedModelIDs.has(modelInfo.id)}
                                containerClassName="relative z-10"
                                onChange={() => {
                                  setSelectedModelIDs((previousState) => {
                                    const previousStateSet = new Set(
                                      previousState,
                                    );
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
                            <ModelsListModelSelect
                              data-element-id="models-list-model-select-button"
                              role="button"
                              onClick={() => {
                                if (isMissing && !showLabeledCheckbox) {
                                  onModelSelected(modelInfo);
                                }
                              }}
                            >
                              <Row gap="2">
                                <ModelAndProviderIcons
                                  model={modelInfo.id}
                                  defaultURL={modelInfo.iconUrl}
                                  size="rounded-small"
                                />
                                <Column
                                  gap="1"
                                  grow
                                  minZero
                                  className={joinClassNames()}
                                >
                                  <Row align="start" gap="1">
                                    <ModelListTitle title={modelInfo.title}>
                                      {modelInfo.title}
                                    </ModelListTitle>
                                    {matches ? (
                                      <NewModelTag>
                                        <Trans id="p6NueD" /* NEW */ />
                                      </NewModelTag>
                                    ) : null}
                                    {getDefaultModel.includes(modelInfo.id) ? (
                                      <ModelEnabledMark
                                        data-tooltip-id="global"
                                        data-tooltip-content={translate({
                                          id: "OtTlfU" /* Default model */,
                                        })}
                                      >
                                        <CheckIcon className="w-2.5 h-2.5" />
                                      </ModelEnabledMark>
                                    ) : null}
                                  </Row>
                                  <Row gap="2">
                                    <ModelCapabilityIndicators
                                      modelInfo={modelInfo}
                                    />
                                    {showModelSettingIndicators ? (
                                      <ShowCustomParamsIndicatorShowLimitsIndicatorView
                                        showCustomParamsIndicator={
                                          showCustomParamsIndicator
                                        }
                                        showLimitsIndicator={
                                          showLimitsIndicator
                                        }
                                      />
                                    ) : null}
                                  </Row>
                                </Column>
                              </Row>
                            </ModelsListModelSelect>
                            <Row
                              position="relative"
                              spaceX="2"
                              ms="auto"
                              clickThrough={showLabeledCheckbox}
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
                                    showLabeledCheckbox ||
                                    updateModelSettingLoading ||
                                    (getDefaultModel.includes(modelInfo?.id) &&
                                      modelInfo.installed)
                                  }
                                  data-tooltip-id="global"
                                  data-tooltip-content={
                                    getDefaultModel.includes(modelInfo?.id) &&
                                    modelInfo.installed
                                      ? translate({
                                          id: "t620--" /* You can't disable the default model */,
                                        })
                                      : null
                                  }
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
      </SharedDragging>
    </SortAZColumn>
  );
}
