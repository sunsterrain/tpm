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
  Dragging2,
  ShowCustomParamsIndicatorShowLimitsIndicatorView,
  Dragging,
} from "../Models.jsx";
import { ModelCapabilityIndicators } from "../providers/ModelCapabilityIndicators.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { filterByTitleSearch, joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
  let { i18n, _: _10 } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [value, setValue] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    [state, setState] = React.useState(new Set()),
    [flag3, setFlag3] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [_, callback] = React.useState(false),
    value2 = React.useMemo(
      () => allModels.map((allModel) => allModel.id),
      [flag],
    ),
    filtered = allModels.filter(
      (allModel) => !allModel.source && !allModel.system,
    ),
    items = React.useMemo(() => {
      if (flag2) return filterByTitleSearch(filtered, value);
      if (flag) {
        let filtered2 = allModels.filter((allModel) => allModel.installed);
        state2 &&
          filtered2.sort(
            (left, right) => state2.indexOf(left.id) - state2.indexOf(right.id),
          );
        return filtered2;
      }
      return filterByTitleSearch(
        [...allModels].sort(
          (left, right) => value2.indexOf(left.id) - value2.indexOf(right.id),
        ),
        value,
      );
    }, [allModels, value, flag2, filtered, flag, state2, value2]);
  React.useEffect(() => {
    let setTimeoutResult;
    if (flag3) {
      setTimeoutResult = setTimeout(() => {
        setFlag3(false);
      }, 2e3);
      return () => {
        clearTimeout(setTimeoutResult);
      };
    }
  }, [flag3]);
  let size = state.size,
    callback2 = async () => {
      callback(true);
      try {
        await onDeleteModels([...state]);
        setState(new Set());
        setFlag2(false);
        setValue("");
      } catch (error) {
        toast.error(i18n._(messageFWsBTs2));
        console.error("Error while deleting models", error);
      } finally {
        callback(false);
      }
    },
    isMissing = !flag,
    value3 = React.useMemo(
      () => (Array.isArray(defaultModel) ? defaultModel : [defaultModel]),
      [defaultModel],
    );
  return (
    <Stack fullWidth layout="column" fullHeight className="max-h-full" gap="4">
      {flag ? (
        <Stack layout="row" align="stretch" justify="end" gap="2">
          <ThemedButton
            data-element-id="models-list-sort-by-name-button"
            onClick={() => {
              setState2(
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
              <Trans id="1_ytlt" />
            </Text>
          </ThemedButton>
          <ConfirmationButton
            data-element-id="models-list-sort-reset-button"
            onConfirmed={() => {
              setState2(null);
              setFlag(false);
            }}
            className="antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"
            confirmText={() => (
              <span
                data-tooltip-id="global"
                data-tooltip-content={_10({
                  id: "GdhD7H",
                })}
              >
                <Trans id="Aqw8Kb" />
              </span>
            )}
          >
            <Trans id="dEgA5A" />
          </ConfirmationButton>
          <ThemedButton
            data-element-id="models-list-sort-save-button"
            onClick={async () => {
              state2 && (await onUpdateInstalledModelsOrder(state2));
              setState2(null);
              setFlag(false);
            }}
            theme="slate"
            size="size10"
          >
            <Trans id="DPfwMq" />
          </ThemedButton>
        </Stack>
      ) : (
        <Stack layout="column" gap="4">
          <Stack layout="row" align="center" justify="center" gap="1">
            <SearchInput
              data-element-id="models-list-search-input"
              type="search"
              placeholder={_10({
                id: "YIix5Y",
              })}
              containerClassName="w-full"
              value={value}
              autoComplete="off"
              onChange={(event) => setValue(event.target.value)}
              disabled={updateModelSettingLoading}
            />
            {value || !showMoreActionButtons ? null : (
              <Menu
                data-element-id="models-list-more-actions-menu"
                as="div"
                className="relative -ms-px block"
              >
                {({ open }) => (
                  <ReactJsxRuntime.Fragment>
                    <MenuButton
                      data-element-id="models-list-more-actions-menu-button"
                      className={joinClassNames(
                        open ? "bg-slate-900/20 dark:bg-white/20" : "",
                        "disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 transition-colors h-11 flex items-center justify-center aspect-square rounded-xl hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25",
                      )}
                      disabled={updateModelSettingLoading}
                    >
                      <Text srOnly>
                        <Trans id="aR3Jrq" />
                      </Text>
                      <MoreVerticalIcon className="w-5 h-5 shrink-0" />
                    </MenuButton>
                    <MenuItems
                      data-element-id="models-list-more-actions-menu-items"
                      modal={false}
                      className="rounded-xl bg-white shadow-lg p-2 ring-1 ring-slate-200 focus:outline-none absolute end-0 z-20 mt-1 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color]"
                    >
                      <MenuItem>
                        <Button
                          data-element-id="models-list-reorder-menu-item"
                          onClick={() => {
                            setFlag(true);
                            setValue("");
                          }}
                          variant="menu"
                          mutedWhenDisabled
                          rounded="lg"
                          layout="rowStart"
                          gap="2"
                          fullWidth
                          scale="base"
                          padding="md"
                          className="disabled:hover:bg-transparent"
                        >
                          <SortDescendingIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="toJdZA" />
                          </Text>
                        </Button>
                      </MenuItem>
                      <MenuItem>
                        <Button
                          data-element-id="models-list-bulk-select-menu-item"
                          onClick={() => {
                            setFlag2(true);
                            setState(new Set());
                          }}
                          variant="menu"
                          mutedWhenDisabled
                          rounded="lg"
                          layout="rowStart"
                          gap="2"
                          fullWidth
                          scale="base"
                          padding="md"
                          className="disabled:hover:bg-transparent"
                          disabled={!filtered.length}
                        >
                          <ListLayoutIcon className="w-5 h-5" />
                          <Text nowrap>
                            <Trans id="knMzjB" />
                          </Text>
                        </Button>
                      </MenuItem>
                    </MenuItems>
                  </ReactJsxRuntime.Fragment>
                )}
              </Menu>
            )}
          </Stack>
          {flag2 ? (
            <Stack layout="row" align="center" justify="end" gap="2">
              <LabeledCheckbox
                data-element-id="models-list-select-all-checkbox"
                checked={size === items.length}
                onChange={(event) => {
                  event.target.checked
                    ? setState(new Set(items.map((item) => item.id)))
                    : setState(new Set());
                }}
                disabled={_}
              />
              <Menu
                data-element-id="models-list-bulk-action-menu"
                as="div"
                className="relative w-full min-w-0 grow"
                key="bulk-action-menu"
              >
                <MenuButton
                  data-element-id="models-list-bulk-action-menu-button"
                  disabled={!size || _}
                  className="group focus-visible:outline-blue-600 w-full truncate rounded-xl bg-slate-100 text-slate-900 whitespace-nowrap py-2.5 p-2 gap-2 inline-flex justify-between items-center disabled:cursor-default disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 dark:bg-white/20 dark:text-white"
                >
                  <Text layout="row" gap="2" px="2" minZero>
                    <Text truncate>
                      <Trans id="knMzjB" />
                    </Text>
                    <span className="flex items-center justify-center px-1.5 min-w-5 shrink-0 group-disabled:text-neutral-200 h-5 bg-slate-900/20 dark:bg-white/20 dark:group-disabled:text-neutral-400 rounded-full text-sm">
                      <span>{size}</span>
                    </span>
                  </Text>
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
                      <Button
                        data-element-id="models-list-bulk-delete-menu-item"
                        onClickCapture={(event) => {
                          if (flag3) callback2();
                          else {
                            event.stopPropagation();
                            setFlag3(true);
                          }
                        }}
                        rounded="lg"
                        layout="row"
                        gap="2"
                        transition="colors"
                        padding="iconMd"
                        className={joinClassNames(
                          "disabled:opacity-50 hover:bg-red-600 text-red-600 active:bg-red-600/25",
                          focus ? "bg-red-600 text-white" : "text-red-500",
                          flag3 && "!bg-red-500 text-white",
                        )}
                        disabled={_}
                      >
                        <span className="ps-0.5">
                          <TrashIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span>
                          {flag3 ? (
                            <Trans id="Aqw8Kb" />
                          ) : (
                            <Trans id="cnGeoo" />
                          )}
                        </span>
                      </Button>
                    )}
                  </MenuItem>
                </MenuItems>
              </Menu>
              <SidebarThemedIconButton
                data-element-id="models-list-bulk-action-close-button"
                onClick={() => {
                  setFlag2(false);
                  setState(new Set());
                }}
                icon={CloseIcon}
                followSidebarTheme={false}
                disabled={_}
              />
            </Stack>
          ) : null}
        </Stack>
      )}
      {value && items.length === 0 ? (
        <Stack
          textSize="sm"
          my="4"
          antialiased
          textAlign="center"
          className="text-slate-600 dark:text-slate-400"
        >
          <Trans id="N89cp7" />
          {' "'}
          {value}"
        </Stack>
      ) : null}
      {items.length > 0 ? (
        <Text as="p" tone="body" scale="xs" antialiased className="-mb-1">
          <Trans id="g7jwTg" /> {items.length} <Trans id="BwJKBw" />{" "}
          {allModels.length} <Trans id="1SZ1vp" />
        </Text>
      ) : null}
      <Dragging2.f
        onDragEnd={({ active, over }) => {
          let mapped = items.map((item) => item.id),
            index = mapped.findIndex((item) => item === active.id),
            index2 = mapped.findIndex((item) => item === over.id);
          setState2(arrayMove(mapped, index, index2));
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
              flag ? "space-y-2" : "",
            )}
          >
            <Stack
              data-element-id="models-list-list"
              layout="column"
              fullWidth
              className={joinClassNames(
                flag ? "gap-2" : " gap-1",
                modelListClassName,
              )}
            >
              {items.map((item) => {
                let showCustomParamsIndicator = modelsWithCustomParams.includes(
                    item.id,
                  ),
                  showLimitsIndicator = modelsWithLimits.includes(item.id),
                  matches =
                    Date.now() - new Date(item.releaseDate).getTime() <= 6048e5;
                return (
                  <SortableItem
                    id={item.id}
                    customHandlePosition={true}
                    key={item.id}
                  >
                    {({ listeners, attributes }) => (
                      <div
                        {...(flag
                          ? {
                              ...listeners,
                              ...attributes,
                            }
                          : {})}
                      >
                        <LazyRenderContainer minHeight={56}>
                          <Stack
                            data-element-id="models-list-model-item"
                            data-element-key={item.id}
                            layout="row"
                            align="center"
                            gap="4"
                            position="relative"
                            rounded="xl"
                            px="2"
                            py="1"
                            className={joinClassNames(
                              "transition-all",
                              itemClassName,
                              flag2
                                ? state.has(item.id)
                                  ? "bg-slate-900/20 dark:bg-white/20"
                                  : "hover:bg-gray-100 text-gray-900 dark:text-white dark:hover:bg-zinc-900"
                                : flag
                                  ? "shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab"
                                  : selectedModelID === item.id
                                    ? "bg-slate-900/20 dark:bg-white/20"
                                    : " hover:bg-slate-900/10 dark:hover:bg-white/20",
                            )}
                          >
                            {flag2 ? (
                              <LabeledCheckbox
                                data-element-id="models-list-model-checkbox"
                                id={`checkbox-${item.id}`}
                                type="checkbox"
                                checked={state.has(item.id)}
                                containerClassName="relative z-10"
                                onChange={() => {
                                  setState((previousState) => {
                                    let set = new Set(previousState);
                                    previousState.has(item.id)
                                      ? set.delete(item.id)
                                      : set.add(item.id);
                                    return set;
                                  });
                                }}
                              />
                            ) : null}
                            <Stack
                              data-element-id="models-list-model-select-button"
                              role="button"
                              onClick={() => {
                                isMissing && !flag2 && onModelSelected(item);
                              }}
                              antialiased
                              py="2"
                              className="-my-1"
                              position="relative"
                              extraClassName="z-10"
                              minZero
                              fullWidth
                            >
                              <Stack layout="row" align="center" gap="2">
                                <ModelAndProviderIcons
                                  model={item.id}
                                  defaultURL={item.iconUrl}
                                  size="rounded-small"
                                />
                                <Stack
                                  layout="column"
                                  gap="1"
                                  grow
                                  minZero
                                  className={joinClassNames()}
                                >
                                  <Stack layout="row" align="start" gap="1">
                                    <Text
                                      title={item.title}
                                      minZero
                                      className="line-clamp-2 break-words"
                                      scale="sm"
                                      weight="semibold"
                                      tone="strong"
                                      extraClassName="transition-colors"
                                    >
                                      {item.title}
                                    </Text>
                                    {matches ? (
                                      <Text
                                        noShrink
                                        className="leading-5"
                                        scale="xs"
                                        weight="semibold"
                                        extraClassName="text-green-500"
                                      >
                                        <Trans id="p6NueD" />
                                      </Text>
                                    ) : null}
                                    {value3.includes(item.id) ? (
                                      <Text
                                        mt="0.5"
                                        noShrink
                                        padding="0.5"
                                        className="text-white bg-green-600 dark:bg-green-500"
                                        rounded="full"
                                        layout="row"
                                        extraClassName="justify-center"
                                        data-tooltip-id="global"
                                        data-tooltip-content={_10({
                                          id: "OtTlfU",
                                        })}
                                      >
                                        <CheckIcon className="w-2.5 h-2.5" />
                                      </Text>
                                    ) : null}
                                  </Stack>
                                  <Stack layout="row" align="center" gap="2">
                                    <ModelCapabilityIndicators
                                      modelInfo={item}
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
                                  </Stack>
                                </Stack>
                              </Stack>
                            </Stack>
                            <Stack
                              layout="row"
                              align="center"
                              position="relative"
                              spaceX="2"
                              className={joinClassNames(
                                "ms-auto",
                                flag2 ? "pointer-events-none" : "",
                              )}
                            >
                              {flag ? (
                                <Dragging.f className="w-5 h-5" />
                              ) : showToggleInstalled ? (
                                <ConfigurableToggleSwitch
                                  data-element-id="models-list-model-installed-toggle"
                                  enabled={item.installed}
                                  setEnabled={() => {
                                    item.installed
                                      ? onToggleModelInstalled({
                                          modelID: item.id,
                                          enabled: false,
                                        })
                                      : onToggleModelInstalled({
                                          modelID: item.id,
                                          enabled: true,
                                        });
                                  }}
                                  locked={
                                    flag2 ||
                                    updateModelSettingLoading ||
                                    (value3.includes(item?.id) &&
                                      item.installed)
                                  }
                                  data-tooltip-id="global"
                                  data-tooltip-content={
                                    value3.includes(item?.id) && item.installed
                                      ? _10({
                                          id: "t620--",
                                        })
                                      : null
                                  }
                                />
                              ) : null}
                            </Stack>
                          </Stack>
                        </LazyRenderContainer>
                      </div>
                    )}
                  </SortableItem>
                );
              })}
            </Stack>
          </Stack>
        </SortableContext>
      </Dragging2.f>
    </Stack>
  );
}
