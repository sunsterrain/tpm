import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LazyRenderContainer } from "../ui/LazyRenderContainer.jsx";
import { SortableItem } from "../ui/SortableItem.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import {
  messageFWsBTs2,
  SortDescendingIcon,
  ShowCustomParamsIndicatorShowLimitsIndicatorView,
} from "../Models.jsx";
import { ModelCapabilityIndicators } from "../providers/ModelCapabilityIndicators.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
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
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
import { Dragging as SharedDragging, Handle } from "../Dragging.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
  const [state, setState] = useState(new Set());
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [ids, setIds] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const getAllModelIDs = useMemo(
    () => allModels.map((allModel) => allModel.id),
    [showHandle],
  );
  const filtered = allModels.filter(
    (allModel) => !allModel.source && !allModel.system,
  );
  const items = useMemo(() => {
    if (showLabeledCheckbox) return filterByTitleSearch(filtered, searchText);
    if (showHandle) {
      const filtered = allModels.filter((allModel) => allModel.installed);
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
          getAllModelIDs.indexOf(left.id) - getAllModelIDs.indexOf(right.id),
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
    getAllModelIDs,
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
  const size = state.size;
  const handleDeleteModels = async () => {
    setIsDeleting(true);
    try {
      await onDeleteModels([...state]);
      setState(new Set());
      setShowLabeledCheckbox(false);
      setSearchText("");
    } catch (error) {
      toast.error(i18n._(messageFWsBTs2));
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
    <Column fullWidth fullHeight className="max-h-full" gap="4">
      {showHandle ? (
        <Stack layout="row" align="stretch" justify="end" gap="2">
          <ThemedButton
            data-element-id="models-list-sort-by-name-button"
            onClick={() => {
              setIds(
                allModels
                  .filter((allModel) => allModel.installed)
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
            className="antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"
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
        </Stack>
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
              <Menu
                data-element-id="models-list-more-actions-menu"
                as="div"
                className="relative -ms-px block"
              >
                {({ open }) => (
                  <>
                    <MenuButton
                      data-element-id="models-list-more-actions-menu-button"
                      className={joinClassNames(
                        open ? "bg-slate-900/20 dark:bg-white/20" : "",
                        "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 transition-colors h-11 flex items-center justify-center aspect-square rounded-xl hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
                      )}
                      disabled={updateModelSettingLoading}
                    >
                      <ScreenReaderText>
                        <Trans id="aR3Jrq" /* Open options */ />
                      </ScreenReaderText>
                      <MoreVerticalIcon className="w-5 h-5 shrink-0" />
                    </MenuButton>
                    <MenuItems
                      data-element-id="models-list-more-actions-menu-items"
                      modal={false}
                      className="rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 focus:outline-none absolute end-0 z-20 mt-1 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]"
                    >
                      <MenuItem>
                        <MenuItemButton
                          data-element-id="models-list-reorder-menu-item"
                          onClick={() => {
                            setShowHandle(true);
                            setSearchText("");
                          }}
                          mutedWhenDisabled
                          rounded="lg"
                          layout="rowStart"
                          gap="2"
                          scale="base"
                          padding="md"
                          className="disabled:hover:bg-transparent"
                        >
                          <SortDescendingIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="toJdZA" /* Reorder */ />
                          </Text>
                        </MenuItemButton>
                      </MenuItem>
                      <MenuItem>
                        <MenuItemButton
                          data-element-id="models-list-bulk-select-menu-item"
                          onClick={() => {
                            setShowLabeledCheckbox(true);
                            setState(new Set());
                          }}
                          mutedWhenDisabled
                          rounded="lg"
                          layout="rowStart"
                          gap="2"
                          scale="base"
                          padding="md"
                          className="disabled:hover:bg-transparent"
                          disabled={!filtered.length}
                        >
                          <ListLayoutIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="knMzjB" /* Bulk action */ />
                          </Text>
                        </MenuItemButton>
                      </MenuItem>
                    </MenuItems>
                  </>
                )}
              </Menu>
            )}
          </CenteredRow>
          {showLabeledCheckbox ? (
            <Row justify="end" gap="2">
              <LabeledCheckbox
                data-element-id="models-list-select-all-checkbox"
                checked={size === items.length}
                onChange={(event) => {
                  if (event.target.checked) {
                    setState(new Set(items.map((item) => item.id)));
                  } else {
                    setState(new Set());
                  }
                }}
                disabled={isDeleting}
              />
              <Menu
                data-element-id="models-list-bulk-action-menu"
                as="div"
                className="relative w-full min-w-0 grow"
                key="bulk-action-menu"
              >
                <MenuButton
                  data-element-id="models-list-bulk-action-menu-button"
                  disabled={!size || isDeleting}
                  className="group focus-visible:outline-blue-600 w-full truncate rounded-xl bg-slate-100 text-slate-900 whitespace-nowrap py-2.5 p-2 gap-2 inline-flex justify-between items-center disabled:cursor-default disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 dark:bg-white/20 dark:text-white"
                >
                  <InlineRow gap="2" px="2" minZero>
                    <Text truncate>
                      <Trans id="knMzjB" /* Bulk action */ />
                    </Text>
                    <span className="flex items-center justify-center px-1.5 min-w-5 shrink-0 group-disabled:text-neutral-200 h-5 bg-slate-900/20 dark:bg-white/20 dark:group-disabled:text-neutral-400 rounded-full text-sm">
                      <span>{size}</span>
                    </span>
                  </InlineRow>
                  <Text padding="0.5">
                    <ChevronDownIcon className="w-5 h-5" />
                  </Text>
                </MenuButton>
                <MenuItems
                  data-element-id="models-list-bulk-action-menu-items"
                  className="dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] overflow-hidden custom-scrollbar mt-1 rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 absolute z-20 w-[220px] max-h-72 flex flex-col gap-2 focus:outline-none"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <IconButton
                        data-element-id="models-list-bulk-delete-menu-item"
                        onClickCapture={(event) => {
                          if (isConfirmingDelete) handleDeleteModels();
                          else {
                            event.stopPropagation();
                            setIsConfirmingDelete(true);
                          }
                        }}
                        rounded="lg"
                        layout="row"
                        gap="2"
                        transition="colors"
                        className={joinClassNames(
                          "disabled:opacity-50 hover:bg-red-600 text-red-600 active:bg-red-600/25",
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
                      </IconButton>
                    )}
                  </MenuItem>
                </MenuItems>
              </Menu>
              <SidebarThemedIconButton
                data-element-id="models-list-bulk-action-close-button"
                onClick={() => {
                  setShowLabeledCheckbox(false);
                  setState(new Set());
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
        <Stack
          textSize="sm"
          my="4"
          antialiased
          textAlign="center"
          className="text-slate-600 dark:text-slate-400"
        >
          <Trans id="N89cp7" /* No models found for */ />
          {' "'}
          {searchText}"
        </Stack>
      ) : null}
      {items.length > 0 ? (
        <Paragraph tone="body" scale="xs" antialiased className="-mb-1">
          <Trans id="g7jwTg" /* Showing */ /> {items.length}{" "}
          <Trans id="BwJKBw" /* of */ /> {allModels.length}{" "}
          <Trans id="1SZ1vp" /* models */ />
        </Paragraph>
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
          <Stack
            overflow="yAuto"
            minHeightZero
            scrollbar
            className={joinClassNames(
              "flex-grow",
              className,
              showHandle ? "space-y-2" : "",
            )}
          >
            <Column
              data-element-id="models-list-list"
              fullWidth
              className={joinClassNames(
                showHandle ? "gap-2" : " gap-1",
                modelListClassName,
              )}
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
                          <Row
                            data-element-id="models-list-model-item"
                            data-element-key={modelInfo.id}
                            gap="4"
                            position="relative"
                            rounded="xl"
                            px="2"
                            py="1"
                            className={joinClassNames(
                              "transition-all",
                              itemClassName,
                              showLabeledCheckbox
                                ? state.has(modelInfo.id)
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
                                checked={state.has(modelInfo.id)}
                                containerClassName="relative z-10"
                                onChange={() => {
                                  setState((previousState) => {
                                    const set = new Set(previousState);
                                    if (previousState.has(modelInfo.id)) {
                                      set.delete(modelInfo.id);
                                    } else {
                                      set.add(modelInfo.id);
                                    }
                                    return set;
                                  });
                                }}
                              />
                            ) : null}
                            <Stack
                              data-element-id="models-list-model-select-button"
                              role="button"
                              onClick={() => {
                                if (isMissing && !showLabeledCheckbox) {
                                  onModelSelected(modelInfo);
                                }
                              }}
                              antialiased
                              py="2"
                              className="-my-1"
                              position="relative"
                              extraClassName="z-10"
                              minZero
                              fullWidth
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
                                    <Text
                                      title={modelInfo.title}
                                      minZero
                                      className="line-clamp-2 break-words"
                                      scale="sm"
                                      weight="semibold"
                                      tone="strong"
                                      extraClassName="transition-colors"
                                    >
                                      {modelInfo.title}
                                    </Text>
                                    {matches ? (
                                      <Text
                                        noShrink
                                        className="leading-5"
                                        scale="xs"
                                        weight="semibold"
                                        extraClassName="text-green-500"
                                      >
                                        <Trans id="p6NueD" /* NEW */ />
                                      </Text>
                                    ) : null}
                                    {getDefaultModel.includes(modelInfo.id) ? (
                                      <InlineRow
                                        mt="0.5"
                                        noShrink
                                        padding="0.5"
                                        className="text-white bg-green-600 dark:bg-green-500"
                                        rounded="full"
                                        extraClassName="justify-center"
                                        data-tooltip-id="global"
                                        data-tooltip-content={translate({
                                          id: "OtTlfU" /* Default model */,
                                        })}
                                      >
                                        <CheckIcon className="w-2.5 h-2.5" />
                                      </InlineRow>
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
                            </Stack>
                            <Row
                              position="relative"
                              spaceX="2"
                              className={joinClassNames(
                                "ms-auto",
                                showLabeledCheckbox
                                  ? "pointer-events-none"
                                  : "",
                              )}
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
                          </Row>
                        </LazyRenderContainer>
                      </div>
                    )}
                  </SortableItem>
                );
              })}
            </Column>
          </Stack>
        </SortableContext>
      </SharedDragging>
    </Column>
  );
}
