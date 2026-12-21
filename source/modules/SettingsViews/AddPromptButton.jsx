import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { GridIcon } from "../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { TagIcon } from "../icons/TagIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { PromptLibraryEmptyCreateButtonView } from "../SettingsParts/PromptLibraryEmptyCreateButtonView.jsx";
import { PromptEditor } from "../SettingsParts/PromptEditor.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../state/ApplicationConstants.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { toast } from "react-hot-toast";
export function renderAddPromptButton({
  promptItem,
  show,
  em,
  ef,
  eN,
  setShow,
  canUseCommunityPrompts,
  eu,
  v,
  eb,
  eh,
  ep,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
  ex,
  user,
  er,
  ev,
  setPromptItem,
  i18n,
  WidthHeightView2,
  WidthHeightView3,
  ek,
  ew,
  ej,
  eA,
  eM,
  eI,
  m,
  scheduleSync,
  h,
  PromptStoreDialogView,
  ed,
  ey,
}) {
  return (
    <div className="@container h-screen overflow-y-auto">
      {promptItem || show ? null : (
        <div className="p-6 space-y-4 sm:space-y-6">
          <div className="flex flex-col gap-10 sm:gap-4">
            <div className="flex sm:flex-row flex-col items-start justify-between gap-4 sm:gap-2">
              <div className="space-y-2 w-full">
                <h2 className="text-3xl font-bold">
                  <Trans id="MqJtNb" />
                </h2>
                <p className="text-gray-500 text-sm">
                  <Trans id="o0VDVK" />
                </p>
              </div>
              {em && 0 !== ef.length ? (
                <div className="block sm:hidden w-full sm:w-0">{eN()}</div>
              ) : null}
              <div className="flex items-end justify-end gap-2 w-full sm:w-fit">
                <ThemedButton
                  data-element-id="add-prompt-button"
                  onClick={() => setShow(true)}
                  className="whitespace-nowrap sm:w-fit w-full"
                >
                  <span>
                    <Trans id="OawP82" />
                  </span>
                </ThemedButton>
                {canUseCommunityPrompts ? (
                  <ThemedButton
                    data-element-id="prompt-library-browse-button"
                    onClick={() => eu(true)}
                    className="whitespace-nowrap sm:w-fit w-full"
                    theme="slate"
                  >
                    <Trans id="YYt3fR" />
                  </ThemedButton>
                ) : null}
              </div>
            </div>
            {em && 0 !== ef.length ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="flex sm:justify-normal justify-end items-center gap-2 sm:gap-4 w-full">
                  <div className="sm:block hidden w-full">{eN()}</div>
                  <div
                    className={joinClassNames(
                      v ? "hidden sm:flex" : "flex",
                      "sm:justify-normal justify-end items-center gap-2 sm:gap-4",
                    )}
                  >
                    <Menu
                      as="div"
                      className="self-stretch relative inline-block text-start"
                    >
                      <MenuButton
                        data-element-id="prompt-library-tag-filter-button"
                        className="h-full flex items-center gap-1.5 truncate text-sm border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 dark:bg-zinc-800"
                      >
                        <TagIcon className="dark:text-gray-400 text-gray-600 h-4 w-4 shrink-0" />
                        <span className="sm:hidden block">
                          <Trans id="OYHzN1" />
                        </span>
                        <span className="hidden sm:block">
                          <Trans id="ym_yoX" />
                        </span>
                        <ChevronDownIcon
                          className="ms-2 -me-1 h-3 w-3 sm:h-4 sm:w-4 shrink-0 dark:text-gray-400 text-gray-700"
                          aria-hidden="true"
                        />
                      </MenuButton>
                      <MenuItems
                        data-element-id="prompt-library-tag-filter-menu"
                        className="absolute start-0 z-20 mt-2 w-56 max-h-[300px] overflow-auto origin-top-left rounded-md bg-white dark:bg-zinc-800 dark:ring-gray-700 shadow-lg ring-1 ring-gray-200 focus:outline-none"
                      >
                        <div className="p-1">
                          {eb?.length > 0 ? (
                            eb.map((e) => (
                              <div
                                data-element-id="prompt-library-tag-filter-menu-item"
                                data-element-key={e.id}
                                className="flex items-center px-3 py-2 text-sm dark:hover:bg-white/20 hover:bg-gray-100 rounded-md transition-all"
                                onClick={() => {
                                  eh((t) =>
                                    t.some((t) => t.id === e.id)
                                      ? t.filter((t) => t.id !== e.id)
                                      : [...t, e],
                                  );
                                }}
                                key={e.id}
                              >
                                <input
                                  data-element-id="prompt-library-tag-filter-checkbox"
                                  data-element-key={e.id}
                                  type="checkbox"
                                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 me-2"
                                  checked={ep.some((t) => t.id === e.id)}
                                />
                                <span>{e.name}</span>
                              </div>
                            ))
                          ) : (
                            <p className="py-2 text-sm text-gray-500 dark:text-gray-400 text-center">
                              <Trans id="JD9x0S" />
                            </p>
                          )}
                        </div>
                      </MenuItems>
                    </Menu>
                    <select
                      data-element-id="sort-characters"
                      className="self-stretch flex w-fit rounded-lg py-2 ps-3 pe-7 sm:pe-8 border-gray-300 dark:border-gray-700 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
                      value={promptLibrarySortBy}
                      onChange={(e) => setPromptLibrarySortBy(e.target.value)}
                    >
                      <option value="title">
                        {"↓ "}
                        <Trans id="MHrjPM" />
                      </option>
                      <option value="lastUsedAt">
                        <Trans id="tKCBU0" />
                      </option>
                      <option value="createdAt">
                        <Trans id="JwWiPD" />
                      </option>
                    </select>
                    <div className="text-gray-500 hover:bg-gray-100 group hidden sm:flex sm:justify-center rounded-md transition-colors w-fit dark:hover:bg-zinc-700">
                      {[
                        {
                          id: "list",
                          icon: ListLayoutIcon,
                        },
                        {
                          id: "grid",
                          icon: GridIcon,
                        },
                      ].map((e) => (
                        <button
                          data-element-id="prompt-library-layout-button"
                          data-element-key={e.id}
                          onClick={() => setPromptListLayout(e.id)}
                          className={joinClassNames(
                            promptListLayout === e.id
                              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                              : "",
                            "border border-transparent px-2 py-2 rounded-md h-full",
                          )}
                          key={e.id}
                        >
                          <e.icon className="h-4 w-4 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                {ep?.length > 0 ? (
                  <div className="flex items-center gap-2">
                    {ep.map((e) => (
                      <div
                        className="cursor-default inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 transition-all focus-visible:outline-gray-600 dark:text-gray-300 dark:ring-gray-600"
                        key={e.id}
                      >
                        <span>{e.name}</span>
                        <button
                          data-element-id="prompt-library-tag-filter-remove-button"
                          data-element-key={e.id}
                          onClick={() => {
                            eh((t) => t.filter((t) => t.id !== e.id));
                          }}
                          className="z-10 relative transition-colors hover:text-black dark:hover:text-white"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          {ex && !user && (
            <div className="flex items-center justify-center gap-2 text-red-500 rounded-lg p-4 bg-red-500/10 w-full">
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans id="m1DS6L" />
            </div>
          )}
          {em ? (
            0 === ef.length ? (
              <div className="flex items-center justify-center h-[70vh]">
                <PromptLibraryEmptyCreateButtonView
                  canAddNew={true}
                  onAddClick={() => setShow(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => eu(true)}
                />
              </div>
            ) : 0 === er(ev, v).length ? (
              <div className="text-center text-gray-700 dark:text-gray-200 p-4 border border-dashed border-gray-300 dark:border-zinc-600 rounded-lg">
                <Trans
                  id="dk-V_P"
                  values={{
                    0: v || ep.map((e) => e.name).join(", "),
                  }}
                />
              </div>
            ) : null
          ) : null}
          {promptItem ? null : (
            <div
              className={
                "list" === promptListLayout
                  ? "grid grid-cols-1 gap-4 auto-rows-fr"
                  : "grid @[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4 grid-cols-1 gap-4 auto-rows-fr"
              }
            >
              {er(
                [...(ev || [])].sort((e, t) =>
                  e.favoritedAt && !t.favoritedAt
                    ? -1
                    : !e.favoritedAt && t.favoritedAt
                      ? 1
                      : "title" === promptLibrarySortBy
                        ? e.title.localeCompare(t.title)
                        : "createdAt" === promptLibrarySortBy
                          ? new Date(t.createdAt) - new Date(e.createdAt)
                          : "lastUsedAt" === promptLibrarySortBy
                            ? new Date(t.lastUsedAt) - new Date(e.lastUsedAt)
                            : 0,
                ),
                v,
              )
                .filter((e) => e?.prompt)
                .map((e) => {
                  var o;
                  let s,
                    { numVars, numAgents, numQueue } =
                      ((s = (
                        (o = e.prompt).match(TEMPLATE_VARIABLE_REGEX) || []
                      ).length),
                      {
                        numVars: s,
                        numAgents: (o.match(MENTION_REGEX) || []).length,
                        numQueue: (o.match(HORIZONTAL_RULE_SPLIT_REGEX) || [])
                          .length,
                      });
                  return (
                    <div
                      data-element-id="prompt-library-prompt-item"
                      data-element-key={e.id}
                      className={joinClassNames(
                        e.isOrgPrompt ? "cursor-default" : "cursor-pointer",
                        "group p-4 border border-gray-200 dark:border-gray-600 rounded-xl flex flex-col justify-between gap-4 h-full w-full hover:shadow-md transition-all",
                      )}
                      onClick={() => {
                        e.isOrgPrompt || setPromptItem(e);
                      }}
                      key={e.id}
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-4">
                          <div
                            className={joinClassNames(
                              "list" === promptListLayout
                                ? "sm:w-auto w-full sm:justify-start justify-between"
                                : "w-full justify-between",
                              "min-w-0 flex gap-4",
                            )}
                          >
                            <h3 className="truncate leading-5 text-lg font-semibold">
                              {e.titleMsg ? i18n._(e.titleMsg) : e.title}
                            </h3>
                            {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
                              <div
                                className={
                                  "sm:opacity-0 sm:w-0 group-hover:opacity-100 group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto text-gray-500 dark:text-gray-400 flex items-center gap-x-2 whitespace-nowrap justify-end"
                                }
                              >
                                {numVars > 0 ? (
                                  <div className="flex items-center text-xs gap-x-1">
                                    <WidthHeightView2 className="w-3 h-3" />
                                    {numVars}{" "}
                                    {1 === numVars ? (
                                      <Trans id="48CuDM" />
                                    ) : (
                                      <Trans id="_AB7hm" />
                                    )}
                                  </div>
                                ) : null}
                                {numAgents > 0 ? (
                                  <div className="flex items-center text-xs gap-x-1">
                                    <ChatbotIcon className="w-3 h-3" />
                                    {numAgents}{" "}
                                    {1 === numAgents ? (
                                      <Trans id="fcYF58" />
                                    ) : (
                                      <Trans id="ftfADk" />
                                    )}
                                  </div>
                                ) : null}
                                {numQueue > 0 ? (
                                  <div className="flex items-center text-xs gap-x-1">
                                    <WidthHeightView3 className="w-3 h-3" />
                                    {numQueue} <Trans id="E3ezcL" />
                                  </div>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                          {"list" === promptListLayout ? (
                            <div
                              data-element-id="prompt-library-prompt-row-actions-panel"
                              data-element-key={e.id}
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="sm:flex items-center hidden sm:w-auto w-0"
                            >
                              {ek({
                                elementId: "prompt-library-favorite-button",
                                tooltipContent: e?.favoritedAt
                                  ? CoreI18n._({
                                      id: "oGlwk-",
                                    })
                                  : CoreI18n._({
                                      id: "6Ki4Pv",
                                    }),
                                iconClassName: e?.favoritedAt
                                  ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                                  : "",
                                icon: e.favoritedAt
                                  ? StarFilledIcon
                                  : StarOutlineIcon,
                                onClick: () => ew(e),
                              })}
                              {e.isOrgPrompt ? null : (
                                <ReactJsxRuntime.Fragment>
                                  {ej({
                                    prompt: e,
                                  })}
                                  {eA({
                                    prompt: e,
                                  })}
                                  {eM({
                                    prompt: e,
                                  })}
                                </ReactJsxRuntime.Fragment>
                              )}
                              <div className="ms-2">
                                {eI({
                                  prompt: e,
                                })}
                              </div>
                            </div>
                          ) : null}
                        </div>
                        {e.description || e.tags?.length > 0 ? (
                          <div
                            className={joinClassNames(
                              "list" === promptListLayout
                                ? ""
                                : "justify-between",
                              "flex gap-4 items-center",
                            )}
                          >
                            {e.description ? (
                              <p
                                style={{
                                  overflowWrap: "anywhere",
                                }}
                                className="first-letter:capitalize text-sm text-gray-800 line-clamp-1 dark:text-gray-300"
                              >
                                {e.descriptionMsg
                                  ? i18n._(e.descriptionMsg)
                                  : e.description}
                              </p>
                            ) : null}
                            {e.tags?.length ? (
                              <div className="flex items-center gap-1">
                                {e.tags.slice(0, 3).map((e) => (
                                  <button
                                    data-element-id="prompt-library-prompt-tag-button"
                                    data-element-key={e.id}
                                    className="whitespace-normal sm:whitespace-nowrap inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 transition-all focus-visible:outline-gray-600 dark:text-gray-300 dark:hover:bg-gray-600/30 dark:ring-gray-600"
                                    onClick={(t) => {
                                      t.stopPropagation();
                                      eh([e]);
                                    }}
                                    key={e.id}
                                  >
                                    {e.name}
                                  </button>
                                ))}
                                {e.tags.length > 3 && (
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    +{e.tags.length - 3}
                                  </span>
                                )}
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                      <div
                        data-element-id="prompt-library-prompt-actions-panel"
                        data-element-key={e.id}
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className={joinClassNames(
                          "list" === promptListLayout
                            ? "sm:hidden flex"
                            : "flex",
                          "pt-3 w-full border-t border-gray-100 dark:border-zinc-800 items-center gap-4 justify-between",
                        )}
                      >
                        <div className="flex items-center">
                          {ek({
                            elementId: "prompt-library-favorite-button",
                            tooltipContent: e?.favoritedAt
                              ? CoreI18n._({
                                  id: "oGlwk-",
                                })
                              : CoreI18n._({
                                  id: "6Ki4Pv",
                                }),
                            iconClassName: e.favoritedAt
                              ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                              : "",
                            icon: e.favoritedAt
                              ? StarFilledIcon
                              : StarOutlineIcon,
                            onClick: () => ew(e),
                          })}
                          {e.isOrgPrompt ? null : (
                            <div className="flex items-center">
                              {ej({
                                prompt: e,
                              })}
                              {eA({
                                prompt: e,
                              })}
                              {eM({
                                prompt: e,
                              })}
                            </div>
                          )}
                        </div>
                        {eI({
                          prompt: e,
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}
      {promptItem || show ? (
        <PromptEditor
          promptItem={promptItem}
          onUpdate={(e) => {
            m((t) => {
              let a = t.findIndex((t) => t.id === e.id);
              if (-1 === a) return t;
              let i = [...t];
              i[a] = e;
              return i;
            });
            setPromptItem(null);
            scheduleSync();
          }}
          show={show}
          setShow={setShow}
          onAdd={({ title, description, prompt, tags, favoritedAt }) => {
            m([
              {
                id: "pr-" + uuidv4(),
                title,
                description,
                prompt,
                tags,
                createdAt: new Date(),
                lastUsedAt: new Date(),
                syncedAt: null,
                favoritedAt,
              },
              ...h,
            ]);
            setShow(false);
            scheduleSync();
          }}
          onCancel={() => {
            setShow(false);
            setPromptItem(null);
          }}
          tagSuggestions={eb}
        />
      ) : null}
      {canUseCommunityPrompts ? (
        <PromptStoreDialogView
          open={ed}
          setOpen={eu}
          onSelected={(e) => {
            m([
              ...(h || []),
              ...e
                .map((e) => ey.find((t) => t.id === e))
                .filter(Boolean)
                .map((e) => ({
                  ...e,
                  id: "pr-" + uuidv4(),
                  lastUsedAt: new Date(),
                  syncedAt: null,
                  tags: e.tag
                    ? [
                        {
                          id: e.tag,
                          name: e.tag,
                        },
                      ]
                    : [],
                })),
            ]);
            scheduleSync();
            toast.success(
              CoreI18n._({
                id: "tywOcg",
              }),
            );
          }}
        />
      ) : null}
    </div>
  );
}
