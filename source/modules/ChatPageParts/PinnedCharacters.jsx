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
import { PinnedCharactersContainer } from "../components/layout/PinnedCharactersContainer.jsx";
import { AgentsPinnedCancelButton } from "../components/buttons/AgentsPinnedCancelButton.jsx";
import { AgentsPinnedSaveButton } from "../components/buttons/AgentsPinnedSaveButton.jsx";
import { AgentsPinnedEditButton } from "../components/buttons/AgentsPinnedEditButton.jsx";
import { AgentsPinnedViewAllButton } from "../components/buttons/AgentsPinnedViewAllButton.jsx";
import { AgentsPinnedUnpinButton } from "../components/buttons/AgentsPinnedUnpinButton.jsx";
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
              : (value || []).filter((item) => "system" !== item.type),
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
    <PinnedCharactersContainer
      style={{
        maxWidth: DEFAULT_CONTENT_WIDTH,
      }}
    >
      <div className="pt-8 flex items-center justify-center flex-col gap-y-4">
        <div
          data-element-id="pinned-characters-header"
          className={joinClassNames(
            "w-full justify-between inline-flex",
            flag ? "" : "items-center",
          )}
        >
          <div
            className={joinClassNames(
              "group flex",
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
          </div>
          {allowOpen ? (
            flag ? (
              <div className="flex gap-x-2">
                <AgentsPinnedCancelButton
                  onClick={() => {
                    setItems(pinnedCharacterOrder);
                    setRecord({});
                    setFlag(false);
                  }}
                >
                  <Trans id="dEgA5A" />
                </AgentsPinnedCancelButton>
                <AgentsPinnedSaveButton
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
                >
                  <Trans id="tfDRzk" />
                </AgentsPinnedSaveButton>
              </div>
            ) : (
              <div className="h-6 justify-start items-center gap-4 flex">
                <AgentsPinnedEditButton
                  onClick={() => {
                    setItems(pinnedCharacterOrder);
                    setRecord({});
                    setFlag(true);
                  }}
                >
                  <Trans id="ePK91l" />
                </AgentsPinnedEditButton>
                <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700" />
                <AgentsPinnedViewAllButton onClick={onOpen}>
                  <Trans
                    id="nDMP_Q"
                    values={{
                      count: amount,
                    }}
                  />
                </AgentsPinnedViewAllButton>
              </div>
            )
          ) : null}
        </div>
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
                "list" === pinnedCharacterLayout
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
                      "Enter" === event.key && _(item);
                    }}
                    onClick={() => {
                      flag || _(item);
                    }}
                    className={joinClassNames(
                      "h-full min-h-[76px]",
                      "list" === pinnedCharacterLayout
                        ? "w-full inline-flex justify-start relative group rounded-lg"
                        : "w-full inline-flex justify-center items-center relative group rounded-lg",
                      flag
                        ? "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab"
                        : "cursor-pointer",
                      flag
                        ? "list" === pinnedCharacterLayout
                          ? "py-[calc(0.5rem-1px)] ps-[29px] pe-7"
                          : "p-[calc(0.5rem-1px)]"
                        : "",
                    )}
                  >
                    {flag ? null : (
                      <span
                        className={joinClassNames(
                          "list" === pinnedCharacterLayout
                            ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
                            : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
                          "absolute inset-0 -z-0 rounded-lg group-hover:bg-slate-900/10 transition-colors dark:group-hover:bg-white/20",
                        )}
                      />
                    )}
                    {allowOpen && flag ? (
                      <ReactJsxRuntime.Fragment>
                        <div
                          className={joinClassNames(
                            "absolute rounded-full text-slate-600 dark:text-slate-400 items-center justify-center flex",
                            "list" === pinnedCharacterLayout
                              ? "top-1/2 -translate-y-1/2 start-1"
                              : "top-1.5 start-1.5",
                          )}
                        >
                          <Dragging.f className="w-[18px] h-[18px] shrink-0" />
                        </div>
                        <AgentsPinnedUnpinButton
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
                        >
                          <CloseIcon className="w-[18px] h-[18px]" />
                        </AgentsPinnedUnpinButton>
                      </ReactJsxRuntime.Fragment>
                    ) : null}
                    <div
                      className={joinClassNames(
                        "h-full",
                        "list" === pinnedCharacterLayout
                          ? "flex items-center justify-start gap-4"
                          : "inline-flex flex-col justify-start items-center gap-2",
                      )}
                    >
                      <div
                        className={joinClassNames(
                          "list" === pinnedCharacterLayout
                            ? "flex-shrink-0 flex-col justify-start items-start inline-flex"
                            : "shrink basis-0 flex-col justify-start items-start flex",
                        )}
                      >
                        <ResolvedImageAndCharacterAvatar
                          character={item}
                          size={
                            "list" === pinnedCharacterLayout
                              ? "size10"
                              : "size16"
                          }
                        />
                      </div>
                      <div
                        className={joinClassNames(
                          "list" === pinnedCharacterLayout
                            ? "flex-col justify-start items-start gap-1 inline-flex"
                            : "flex-col justify-start items-start gap-1 flex",
                        )}
                      >
                        <div
                          data-element-id="character-title"
                          className={joinClassNames(
                            "list" === pinnedCharacterLayout
                              ? "font-semibold text-slate-900 dark:text-white text-base font-inter line-clamp-1"
                              : "font-semibold text-slate-900 dark:text-white text-base font-inter text-center self-stretch line-clamp-1",
                          )}
                        >
                          {item.title}
                        </div>
                        <div
                          data-element-id="character-description"
                          className={joinClassNames(
                            "list" === pinnedCharacterLayout
                              ? "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter"
                              : "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter text-center",
                          )}
                        >
                          {item.description}
                        </div>
                      </div>
                    </div>
                  </div>
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </Dragging2.f>
      </div>
    </PinnedCharactersContainer>
  ) : null;
}
