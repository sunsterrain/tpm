import { CloseIcon } from "../icons/CloseIcon.jsx";
import { SortableItem } from "../ui/SortableItem.jsx";
import {
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
  LayoutSwitcherOptionButtonView,
  Dragging2,
  Dragging,
} from "../ChatPage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../state/ApplicationConstants.jsx";
import { isAgentPinned, joinClassNames } from "../ChatUtilities.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { Trans } from "@lingui/react";
import {
  arrayMove,
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import * as React from "react";
import * as LodashSortBy from "lodash/sortBy";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function PinnedCharacters({
  systemCharacters = [],
  onCharacterSelected,
  onOpen,
  allowOpen,
  showDefaultCharacters,
}) {
  let [value, callback] = UserCharactersHook(null),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    [pinnedCharacterLayout, setPinnedCharacterLayout] =
      usePinnedCharacterLayout("list"),
    [pinnedCharacterOrder, setPinnedCharacterOrder] =
      usePinnedCharacterOrder(null),
    [flag, setFlag] = React.useState(false),
    [items, setItems] = React.useState([]),
    [record, setRecord] = React.useState({}),
    amount =
      (
        React.useMemo(
          () =>
            showDefaultCharacters
              ? value
              : (value || []).filter((item) => item.type !== "system"),
          [showDefaultCharacters, value],
        ) || []
      ).length + (systemCharacters || []).length,
    items2 = React.useMemo(
      () =>
        [...(value || []), ...(systemCharacters || [])]
          .filter(Boolean)
          .filter((item) =>
            isAgentPinned({
              character: item,
              characterSettings,
            }),
          ),
      [value, systemCharacters, characterSettings],
    ),
    value2 = flag ? items : pinnedCharacterOrder,
    value3 = flag ? items2.filter((item) => !record[item.id]) : items2,
    items3 = (0, LodashSortBy.default)(value3, function (value4) {
      let index = value2?.indexOf(value4.id);
      return -1 !== index ? index : value2.length;
    });
  React.useEffect(() => {
    value &&
      ((pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder)) ||
        setPinnedCharacterOrder(items3.map((item) => item.id)));
  }, [value]);
  let _ = (value4) => {
    onCharacterSelected(value4);
  };
  return items2.length ? (
    <ContainerBox
      data-element-id="pinned-characters-container"
      mx="auto"
      antialiased
      mb="4"
      style={{
        maxWidth: DEFAULT_CONTENT_WIDTH,
      }}
    >
      <Stack layout="column" align="center" justify="center" gapY="4" pt="8">
        <Stack
          data-element-id="pinned-characters-header"
          layout="inline"
          justify="between"
          fullWidth
          className={joinClassNames(flag ? "" : "items-center")}
        >
          <Stack
            layout="row"
            group
            className={joinClassNames(
              flag
                ? "flex-col space-y-0.5 items-start"
                : "items-center gap-2 sm:gap-4",
            )}
          >
            <div className="whitespace-nowrap text-base md:text-lg font-semibold leading-7 flex items-center font-inter">
              <Trans id="NTiTcj" />
            </div>
            {flag ? (
              <div className="text-xs text-slate-600 dark:text-slate-400 leading-4">
                <Trans id="CjQccY" />
              </div>
            ) : null}
            {allowOpen && !flag ? (
              <LayoutSwitcherOptionButtonView
                onLayoutChange={setPinnedCharacterLayout}
                defaultLayout={pinnedCharacterLayout}
                className="opacity-100 group-hover:opacity-100 sm:opacity-0"
              />
            ) : null}
          </Stack>
          {allowOpen ? (
            flag ? (
              <Stack layout="row" gapX="2">
                <Button
                  data-element-id="agents-pinned-cancel-button"
                  onClick={() => {
                    setItems(pinnedCharacterOrder);
                    setRecord({});
                    setFlag(false);
                  }}
                  variant="menu"
                  rounded="lg"
                  weight="semibold"
                  layout="row"
                  scale="sm"
                  outlineOffset
                  className="h-9 leading-5 px-3.5 focus-visible:outline-slate-600 dark:outline-slate-400"
                >
                  <Trans id="dEgA5A" />
                </Button>
                <button
                  data-element-id="agents-pinned-save-button"
                  onClick={() => {
                    let characterSettings2;
                    setPinnedCharacterOrder(items);
                    characterSettings2 = {
                      ...characterSettings,
                    };
                    new Set([
                      ...(systemCharacters || []).map((item) => item.id),
                      ...Object.keys(characterSettings),
                    ]).forEach((item) => {
                      record[item] &&
                        (characterSettings2[item] = {
                          ...characterSettings2[item],
                          pinned: false,
                        });
                    });
                    setCharacterSettings(characterSettings2);
                    callback((value4) =>
                      (value4 || []).map((item) =>
                        record[item.id]
                          ? {
                              ...item,
                              pinned: false,
                              syncedAt: null,
                            }
                          : item,
                      ),
                    );
                    setTimeout(() => {
                      setFlag(false);
                    }, 100);
                  }}
                  className="h-9 leading-5 text-sm font-semibold flex items-center px-3.5 rounded-lg bg-blue-600 text-white hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
                >
                  <Trans id="tfDRzk" />
                </button>
              </Stack>
            ) : (
              <Stack
                className="h-6"
                justify="start"
                align="center"
                gap="4"
                layout="row"
              >
                <Button
                  data-element-id="agents-pinned-edit-button"
                  onClick={() => {
                    setItems(pinnedCharacterOrder);
                    setRecord({});
                    setFlag(true);
                  }}
                  variant="linkHover"
                  weight="semibold"
                  transition="colors"
                  scale="sm"
                  align="center"
                  className="md:text-base leading-normal font-inter"
                >
                  <Trans id="ePK91l" />
                </Button>
                <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700" />
                <Button
                  data-element-id="agents-pinned-view-all-button"
                  onClick={onOpen}
                  variant="linkHover"
                  weight="semibold"
                  transition="colors"
                  scale="sm"
                  align="center"
                  className="md:text-base leading-normal font-inter"
                >
                  <Trans
                    id="nDMP_Q"
                    values={{
                      count: amount,
                    }}
                  />
                </Button>
              </Stack>
            )
          ) : null}
        </Stack>
        <Dragging2.f
          onDragEnd={({ active, over }) => {
            if (over && active.id !== over.id) {
              let mapped = items3.map((item) => item.id),
                index = mapped.indexOf(active.id),
                index2 = mapped.indexOf(over.id);
              setItems(arrayMove(mapped, index, index2));
            }
          }}
        >
          <SortableContext
            items={items3}
            strategy={rectSortingStrategy}
            disabled={!flag}
          >
            <div
              data-element-id="pinned-characters-list"
              className={joinClassNames(
                pinnedCharacterLayout === "list"
                  ? "w-full grid grid-cols-1 @[641px]:grid-cols-2 gap-4"
                  : "grid grid-cols-2 @[641px]:grid-cols-3 @[769px]:grid-cols-4 gap-x-4 gap-y-8 w-full",
              )}
            >
              {items3.map((item) => (
                <SortableItem id={item.id} key={item.id}>
                  <div
                    data-element-id="single-character-container"
                    data-element-key={item.id}
                    tabIndex="0"
                    onKeyDown={(event) => {
                      event.key === "Enter" && _(item);
                    }}
                    onClick={() => {
                      flag || _(item);
                    }}
                    className={joinClassNames(
                      "h-full min-h-[76px]",
                      pinnedCharacterLayout === "list"
                        ? "w-full inline-flex justify-start relative group rounded-lg"
                        : "w-full inline-flex justify-center items-center relative group rounded-lg",
                      flag
                        ? "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab"
                        : "cursor-pointer",
                      flag
                        ? pinnedCharacterLayout === "list"
                          ? "py-[calc(0.5rem-1px)] ps-[29px] pe-7"
                          : "p-[calc(0.5rem-1px)]"
                        : "",
                    )}
                  >
                    {flag ? null : (
                      <span
                        className={joinClassNames(
                          pinnedCharacterLayout === "list"
                            ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
                            : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
                          "absolute inset-0 -z-0 rounded-lg group-hover:bg-slate-900/10 transition-colors dark:group-hover:bg-white/20",
                        )}
                      />
                    )}
                    {allowOpen && flag ? (
                      <ReactJsxRuntime.Fragment>
                        <Stack
                          layout="row"
                          align="center"
                          justify="center"
                          position="absolute"
                          rounded="full"
                          className={joinClassNames(
                            "text-slate-600 dark:text-slate-400",
                            pinnedCharacterLayout === "list"
                              ? "top-1/2 -translate-y-1/2 start-1"
                              : "top-1.5 start-1.5",
                          )}
                        >
                          <Dragging.f className="w-[18px] h-[18px] shrink-0" />
                        </Stack>
                        <button
                          data-element-id="agents-pinned-unpin-button"
                          data-element-key={item.id}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            setRecord((previousRecord) => ({
                              ...previousRecord,
                              [item.id]: true,
                            }));
                            setItems((previousItems) =>
                              previousItems.filter(
                                (previousItem) => previousItem !== item.id,
                              ),
                            );
                          }}
                          className="top-1 end-1 absolute p-0.5 rounded-full hover:bg-slate-900/10 active:bg-slate-900/25 text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 items-center justify-center flex"
                        >
                          <CloseIcon className="w-[18px] h-[18px]" />
                        </button>
                      </ReactJsxRuntime.Fragment>
                    ) : null}
                    <Stack
                      fullHeight
                      className={joinClassNames(
                        pinnedCharacterLayout === "list"
                          ? "flex items-center justify-start gap-4"
                          : "inline-flex flex-col justify-start items-center gap-2",
                      )}
                    >
                      <div
                        className={joinClassNames(
                          pinnedCharacterLayout === "list"
                            ? "flex-shrink-0 flex-col justify-start items-start inline-flex"
                            : "shrink basis-0 flex-col justify-start items-start flex",
                        )}
                      >
                        <ResolvedImageAndCharacterAvatar
                          character={item}
                          size={
                            pinnedCharacterLayout === "list"
                              ? "size10"
                              : "size16"
                          }
                        />
                      </div>
                      <div
                        className={joinClassNames(
                          pinnedCharacterLayout === "list"
                            ? "flex-col justify-start items-start gap-1 inline-flex"
                            : "flex-col justify-start items-start gap-1 flex",
                        )}
                      >
                        <div
                          data-element-id="character-title"
                          className={joinClassNames(
                            pinnedCharacterLayout === "list"
                              ? "font-semibold text-slate-900 dark:text-white text-base font-inter line-clamp-1"
                              : "font-semibold text-slate-900 dark:text-white text-base font-inter text-center self-stretch line-clamp-1",
                          )}
                        >
                          {item.title}
                        </div>
                        <div
                          data-element-id="character-description"
                          className={joinClassNames(
                            pinnedCharacterLayout === "list"
                              ? "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter"
                              : "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter text-center",
                          )}
                        >
                          {item.description}
                        </div>
                      </div>
                    </Stack>
                  </div>
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </Dragging2.f>
      </Stack>
    </ContainerBox>
  ) : null;
}
