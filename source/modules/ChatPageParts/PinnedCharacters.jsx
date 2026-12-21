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
export function PinnedCharacters({
  systemCharacters = [],
  onCharacterSelected,
  onOpen,
  allowOpen,
  showDefaultCharacters,
}) {
  let [i, r] = UserCharactersHook(null),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    [pinnedCharacterLayout, setPinnedCharacterLayout] =
      usePinnedCharacterLayout("list"),
    [pinnedCharacterOrder, setPinnedCharacterOrder] =
      usePinnedCharacterOrder(null),
    [x, p] = React.useState(false),
    [f, b] = React.useState([]),
    [j, v] = React.useState({}),
    w =
      (
        React.useMemo(
          () =>
            showDefaultCharacters
              ? i
              : (i || []).filter((e) => "system" !== e.type),
          [showDefaultCharacters, i],
        ) || []
      ).length + (systemCharacters || []).length,
    y = React.useMemo(
      () =>
        [...(i || []), ...(systemCharacters || [])]
          .filter(Boolean)
          .filter((e) =>
            isAgentPinned({
              character: e,
              characterSettings,
            }),
          ),
      [i, systemCharacters, characterSettings],
    ),
    k = x ? f : pinnedCharacterOrder,
    N = x ? y.filter((e) => !j[e.id]) : y,
    C = (0, LodashSortBy.default)(N, function (e) {
      let t = k?.indexOf(e.id);
      return -1 !== t ? t : k.length;
    });
  React.useEffect(() => {
    i &&
      ((pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder)) ||
        setPinnedCharacterOrder(C.map((e) => e.id)));
  }, [i]);
  let _ = (e) => {
    onCharacterSelected(e);
  };
  return y.length ? (
    <div
      data-element-id="pinned-characters-container"
      className="@container mx-auto antialiased mb-4"
      style={{
        maxWidth: DEFAULT_CONTENT_WIDTH,
      }}
    >
      <div className="pt-8 flex items-center justify-center flex-col gap-y-4">
        <div
          data-element-id="pinned-characters-header"
          className={joinClassNames(
            "w-full justify-between inline-flex",
            x ? "" : "items-center",
          )}
        >
          <div
            className={joinClassNames(
              "group flex",
              x
                ? "flex-col space-y-0.5 items-start"
                : "items-center gap-2 sm:gap-4",
            )}
          >
            <div className="whitespace-nowrap text-base md:text-lg font-semibold leading-7 flex items-center font-inter">
              <Trans id="NTiTcj" />
            </div>
            {x ? (
              <div className="text-xs text-slate-600 dark:text-slate-400 leading-4">
                <Trans id="CjQccY" />
              </div>
            ) : null}
            {allowOpen && !x ? (
              <LayoutSwitcherOptionButtonView
                onLayoutChange={setPinnedCharacterLayout}
                defaultLayout={pinnedCharacterLayout}
                className="opacity-100 group-hover:opacity-100 sm:opacity-0"
              />
            ) : null}
          </div>
          {allowOpen ? (
            x ? (
              <div className="flex gap-x-2">
                <button
                  data-element-id="agents-pinned-cancel-button"
                  onClick={() => {
                    b(pinnedCharacterOrder);
                    v({});
                    p(false);
                  }}
                  className="h-9 rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 leading-5 text-sm font-semibold text-slate-900 dark:text-white px-3.5 flex items-center  focus-visible:outline-slate-600 focus-visible:outline-offset-2 dark:outline-slate-400"
                >
                  <Trans id="dEgA5A" />
                </button>
                <button
                  data-element-id="agents-pinned-save-button"
                  onClick={() => {
                    let t;
                    setPinnedCharacterOrder(f);
                    t = {
                      ...characterSettings,
                    };
                    new Set([
                      ...(systemCharacters || []).map((e) => e.id),
                      ...Object.keys(characterSettings),
                    ]).forEach((e) => {
                      j[e] &&
                        (t[e] = {
                          ...t[e],
                          pinned: false,
                        });
                    });
                    setCharacterSettings(t);
                    r((e) =>
                      (e || []).map((e) =>
                        j[e.id]
                          ? {
                              ...e,
                              pinned: false,
                              syncedAt: null,
                            }
                          : e,
                      ),
                    );
                    setTimeout(() => {
                      p(false);
                    }, 100);
                  }}
                  className="h-9 leading-5 text-sm font-semibold flex items-center px-3.5 rounded-lg bg-blue-600 text-white hover:bg-blue-600/80 active:bg-blue-600/75 focus-visible:outline-blue-600 focus-visible:outline-offset-2"
                >
                  <Trans id="tfDRzk" />
                </button>
              </div>
            ) : (
              <div className="h-6 justify-start items-center gap-4 flex">
                <button
                  data-element-id="agents-pinned-edit-button"
                  onClick={() => {
                    b(pinnedCharacterOrder);
                    v({});
                    p(true);
                  }}
                  className="text-center text-sm md:text-base font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors leading-normal font-inter"
                >
                  <Trans id="ePK91l" />
                </button>
                <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700" />
                <button
                  data-element-id="agents-pinned-view-all-button"
                  onClick={onOpen}
                  className="text-center text-sm md:text-base font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors leading-normal font-inter"
                >
                  <Trans
                    id="nDMP_Q"
                    values={{
                      count: w,
                    }}
                  />
                </button>
              </div>
            )
          ) : null}
        </div>
        <Dragging2.f
          onDragEnd={({ active, over }) => {
            if (over && active.id !== over.id) {
              let s = C.map((e) => e.id),
                a = s.indexOf(active.id),
                n = s.indexOf(over.id);
              b(arrayMove(s, a, n));
            }
          }}
        >
          <SortableContext
            items={C}
            strategy={rectSortingStrategy}
            disabled={!x}
          >
            <div
              data-element-id="pinned-characters-list"
              className={joinClassNames(
                "list" === pinnedCharacterLayout
                  ? "w-full grid grid-cols-1 @[641px]:grid-cols-2 gap-4"
                  : "grid grid-cols-2 @[641px]:grid-cols-3 @[769px]:grid-cols-4 gap-x-4 gap-y-8 w-full",
              )}
            >
              {C.map((e) => (
                <SortableItem id={e.id} key={e.id}>
                  <div
                    data-element-id="single-character-container"
                    data-element-key={e.id}
                    tabIndex="0"
                    onKeyDown={(t) => {
                      "Enter" === t.key && _(e);
                    }}
                    onClick={() => {
                      x || _(e);
                    }}
                    className={joinClassNames(
                      "h-full min-h-[76px]",
                      "list" === pinnedCharacterLayout
                        ? "w-full inline-flex justify-start relative group rounded-lg"
                        : "w-full inline-flex justify-center items-center relative group rounded-lg",
                      x
                        ? "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab"
                        : "cursor-pointer",
                      x
                        ? "list" === pinnedCharacterLayout
                          ? "py-[calc(0.5rem-1px)] ps-[29px] pe-7"
                          : "p-[calc(0.5rem-1px)]"
                        : "",
                    )}
                  >
                    {x ? null : (
                      <span
                        className={joinClassNames(
                          "list" === pinnedCharacterLayout
                            ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
                            : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
                          "absolute inset-0 -z-0 rounded-lg group-hover:bg-slate-900/10 transition-colors dark:group-hover:bg-white/20",
                        )}
                      />
                    )}
                    {allowOpen && x ? (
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
                        <button
                          data-element-id="agents-pinned-unpin-button"
                          data-element-key={e.id}
                          onClick={(t) => {
                            t.preventDefault();
                            t.stopPropagation();
                            v((t) => ({
                              ...t,
                              [e.id]: true,
                            }));
                            b((t) => t.filter((t) => t !== e.id));
                          }}
                          className="top-1 end-1 absolute p-0.5 rounded-full hover:bg-slate-900/10 active:bg-slate-900/25 text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 items-center justify-center flex"
                        >
                          <CloseIcon className="w-[18px] h-[18px]" />
                        </button>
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
                          character={e}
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
                          {e.title}
                        </div>
                        <div
                          data-element-id="character-description"
                          className={joinClassNames(
                            "list" === pinnedCharacterLayout
                              ? "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter"
                              : "font-normal text-slate-600 dark:text-slate-400 line-clamp-2 text-xs font-inter text-center",
                          )}
                        >
                          {e.description}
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
    </div>
  ) : null;
}
