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
import { LargeHeading } from "../components/text/Headings.jsx";
import { PromptLibraryTagFilterMenuItem } from "../components/layout/PromptLibraryTagFilterMenuItem.jsx";
import { PromptLibraryTagFilterCheckbox } from "../components/forms/PromptLibraryTagFilterCheckbox.jsx";
import { SortCharacters2 } from "../components/forms/SortCharacters2.jsx";
import { Row, Row1, Row2 } from "../components/layout/Row.jsx";
import { PromptLibraryTagFilterRemoveButton } from "../components/buttons/PromptLibraryTagFilterRemoveButton.jsx";
import { Column3 } from "../components/layout/Column.jsx";
import { PromptLibraryPromptRowActionsPanel } from "../components/layout/PromptLibraryPromptRowActionsPanel.jsx";
import { PromptLibraryPromptTagButton } from "../components/buttons/PromptLibraryPromptTagButton.jsx";
export function renderAddPromptButton({
  promptItem,
  show,
  em: em2,
  ef: ef2,
  eN: eN2,
  setShow,
  canUseCommunityPrompts,
  eu: eu2,
  v: value,
  eb: eb2,
  eh: eh2,
  ep: ep2,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
  ex: ex2,
  user,
  er: er2,
  ev: ev2,
  setPromptItem,
  i18n,
  WidthHeightView2,
  WidthHeightView3,
  ek: ek2,
  ew: ew2,
  ej: ej2,
  eA: eA2,
  eM: eM2,
  eI: eI2,
  m: callback,
  scheduleSync,
  h: items,
  PromptStoreDialogView,
  ed: ed2,
  ey: ey2,
}) {
  return (
    <div className="@container h-screen overflow-y-auto">
      {promptItem || show ? null : (
        <div className="p-6 space-y-4 sm:space-y-6">
          <div className="flex flex-col gap-10 sm:gap-4">
            <div className="flex sm:flex-row flex-col items-start justify-between gap-4 sm:gap-2">
              <div className="space-y-2 w-full">
                <LargeHeading>
                  <Trans id="MqJtNb" />
                </LargeHeading>
                <p className="text-gray-500 text-sm">
                  <Trans id="o0VDVK" />
                </p>
              </div>
              {em2 && 0 !== ef2.length ? (
                <div className="block sm:hidden w-full sm:w-0">{eN2()}</div>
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
                    onClick={() => eu2(true)}
                    className="whitespace-nowrap sm:w-fit w-full"
                    theme="slate"
                  >
                    <Trans id="YYt3fR" />
                  </ThemedButton>
                ) : null}
              </div>
            </div>
            {em2 && 0 !== ef2.length ? (
              <div className="space-y-4 sm:space-y-6">
                <div className="flex sm:justify-normal justify-end items-center gap-2 sm:gap-4 w-full">
                  <div className="sm:block hidden w-full">{eN2()}</div>
                  <div
                    className={joinClassNames(
                      value ? "hidden sm:flex" : "flex",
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
                          {eb2?.length > 0 ? (
                            eb2.map((item) => (
                              <PromptLibraryTagFilterMenuItem
                                data-element-key={item.id}
                                onClick={() => {
                                  eh2((items2) =>
                                    items2.some((item2) => item2.id === item.id)
                                      ? items2.filter(
                                          (item2) => item2.id !== item.id,
                                        )
                                      : [...items2, item],
                                  );
                                }}
                                key={item.id}
                              >
                                <PromptLibraryTagFilterCheckbox
                                  data-element-key={item.id}
                                  type="checkbox"
                                  checked={ep2.some(
                                    (item2) => item2.id === item.id,
                                  )}
                                />
                                <span>{item.name}</span>
                              </PromptLibraryTagFilterMenuItem>
                            ))
                          ) : (
                            <p className="py-2 text-sm text-gray-500 dark:text-gray-400 text-center">
                              <Trans id="JD9x0S" />
                            </p>
                          )}
                        </div>
                      </MenuItems>
                    </Menu>
                    <SortCharacters2
                      value={promptLibrarySortBy}
                      onChange={(event) =>
                        setPromptLibrarySortBy(event.target.value)
                      }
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
                    </SortCharacters2>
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
                      ].map((item) => (
                        <button
                          data-element-id="prompt-library-layout-button"
                          data-element-key={item.id}
                          onClick={() => setPromptListLayout(item.id)}
                          className={joinClassNames(
                            promptListLayout === item.id
                              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                              : "",
                            "border border-transparent px-2 py-2 rounded-md h-full",
                          )}
                          key={item.id}
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                {ep2?.length > 0 ? (
                  <Row2>
                    {ep2.map((item) => (
                      <div
                        className="cursor-default inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-gray-700 ring-1 ring-inset ring-gray-200 transition-all focus-visible:outline-gray-600 dark:text-gray-300 dark:ring-gray-600"
                        key={item.id}
                      >
                        <span>{item.name}</span>
                        <PromptLibraryTagFilterRemoveButton
                          data-element-key={item.id}
                          onClick={() => {
                            eh2((items2) =>
                              items2.filter((item2) => item2.id !== item.id),
                            );
                          }}
                        >
                          ✕
                        </PromptLibraryTagFilterRemoveButton>
                      </div>
                    ))}
                  </Row2>
                ) : null}
              </div>
            ) : null}
          </div>
          {ex2 && !user && (
            <div className="flex items-center justify-center gap-2 text-red-500 rounded-lg p-4 bg-red-500/10 w-full">
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans id="m1DS6L" />
            </div>
          )}
          {em2 ? (
            0 === ef2.length ? (
              <div className="flex items-center justify-center h-[70vh]">
                <PromptLibraryEmptyCreateButtonView
                  canAddNew={true}
                  onAddClick={() => setShow(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => eu2(true)}
                />
              </div>
            ) : 0 === er2(ev2, value).length ? (
              <div className="text-center text-gray-700 dark:text-gray-200 p-4 border border-dashed border-gray-300 dark:border-zinc-600 rounded-lg">
                <Trans
                  id="dk-V_P"
                  values={{
                    0: value || ep2.map((item) => item.name).join(", "),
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
              {er2(
                [...(ev2 || [])].sort((left, right) =>
                  left.favoritedAt && !right.favoritedAt
                    ? -1
                    : !left.favoritedAt && right.favoritedAt
                      ? 1
                      : "title" === promptLibrarySortBy
                        ? left.title.localeCompare(right.title)
                        : "createdAt" === promptLibrarySortBy
                          ? new Date(right.createdAt) - new Date(left.createdAt)
                          : "lastUsedAt" === promptLibrarySortBy
                            ? new Date(right.lastUsedAt) -
                              new Date(left.lastUsedAt)
                            : 0,
                ),
                value,
              )
                .filter((item) => item?.prompt)
                .map((item) => {
                  var text;
                  let length,
                    { numVars, numAgents, numQueue } =
                      ((length = (
                        (text = item.prompt).match(TEMPLATE_VARIABLE_REGEX) ||
                        []
                      ).length),
                      {
                        numVars: length,
                        numAgents: (text.match(MENTION_REGEX) || []).length,
                        numQueue: (
                          text.match(HORIZONTAL_RULE_SPLIT_REGEX) || []
                        ).length,
                      });
                  return (
                    <div
                      data-element-id="prompt-library-prompt-item"
                      data-element-key={item.id}
                      className={joinClassNames(
                        item.isOrgPrompt ? "cursor-default" : "cursor-pointer",
                        "group p-4 border border-gray-200 dark:border-gray-600 rounded-xl flex flex-col justify-between gap-4 h-full w-full hover:shadow-md transition-all",
                      )}
                      onClick={() => {
                        item.isOrgPrompt || setPromptItem(item);
                      }}
                      key={item.id}
                    >
                      <Column3>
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
                              {item.titleMsg
                                ? i18n._(item.titleMsg)
                                : item.title}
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
                            <PromptLibraryPromptRowActionsPanel
                              data-element-key={item.id}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                            >
                              {ek2({
                                elementId: "prompt-library-favorite-button",
                                tooltipContent: item?.favoritedAt
                                  ? CoreI18n._({
                                      id: "oGlwk-",
                                    })
                                  : CoreI18n._({
                                      id: "6Ki4Pv",
                                    }),
                                iconClassName: item?.favoritedAt
                                  ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                                  : "",
                                icon: item.favoritedAt
                                  ? StarFilledIcon
                                  : StarOutlineIcon,
                                onClick: () => ew2(item),
                              })}
                              {item.isOrgPrompt ? null : (
                                <ReactJsxRuntime.Fragment>
                                  {ej2({
                                    prompt: item,
                                  })}
                                  {eA2({
                                    prompt: item,
                                  })}
                                  {eM2({
                                    prompt: item,
                                  })}
                                </ReactJsxRuntime.Fragment>
                              )}
                              <div className="ms-2">
                                {eI2({
                                  prompt: item,
                                })}
                              </div>
                            </PromptLibraryPromptRowActionsPanel>
                          ) : null}
                        </div>
                        {item.description || item.tags?.length > 0 ? (
                          <div
                            className={joinClassNames(
                              "list" === promptListLayout
                                ? ""
                                : "justify-between",
                              "flex gap-4 items-center",
                            )}
                          >
                            {item.description ? (
                              <p
                                style={{
                                  overflowWrap: "anywhere",
                                }}
                                className="first-letter:capitalize text-sm text-gray-800 line-clamp-1 dark:text-gray-300"
                              >
                                {item.descriptionMsg
                                  ? i18n._(item.descriptionMsg)
                                  : item.description}
                              </p>
                            ) : null}
                            {item.tags?.length ? (
                              <Row1>
                                {item.tags.slice(0, 3).map((item2) => (
                                  <PromptLibraryPromptTagButton
                                    data-element-key={item2.id}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      eh2([item2]);
                                    }}
                                    key={item2.id}
                                  >
                                    {item2.name}
                                  </PromptLibraryPromptTagButton>
                                ))}
                                {item.tags.length > 3 && (
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    +{item.tags.length - 3}
                                  </span>
                                )}
                              </Row1>
                            ) : null}
                          </div>
                        ) : null}
                      </Column3>
                      <div
                        data-element-id="prompt-library-prompt-actions-panel"
                        data-element-key={item.id}
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                        className={joinClassNames(
                          "list" === promptListLayout
                            ? "sm:hidden flex"
                            : "flex",
                          "pt-3 w-full border-t border-gray-100 dark:border-zinc-800 items-center gap-4 justify-between",
                        )}
                      >
                        <Row>
                          {ek2({
                            elementId: "prompt-library-favorite-button",
                            tooltipContent: item?.favoritedAt
                              ? CoreI18n._({
                                  id: "oGlwk-",
                                })
                              : CoreI18n._({
                                  id: "6Ki4Pv",
                                }),
                            iconClassName: item.favoritedAt
                              ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                              : "",
                            icon: item.favoritedAt
                              ? StarFilledIcon
                              : StarOutlineIcon,
                            onClick: () => ew2(item),
                          })}
                          {item.isOrgPrompt ? null : (
                            <Row>
                              {ej2({
                                prompt: item,
                              })}
                              {eA2({
                                prompt: item,
                              })}
                              {eM2({
                                prompt: item,
                              })}
                            </Row>
                          )}
                        </Row>
                        {eI2({
                          prompt: item,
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
          onUpdate={(event) => {
            callback((items2) => {
              let index = items2.findIndex((item) => item.id === event.id);
              if (-1 === index) return items2;
              let items3 = [...items2];
              items3[index] = event;
              return items3;
            });
            setPromptItem(null);
            scheduleSync();
          }}
          show={show}
          setShow={setShow}
          onAdd={({ title, description, prompt, tags, favoritedAt }) => {
            callback([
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
              ...items,
            ]);
            setShow(false);
            scheduleSync();
          }}
          onCancel={() => {
            setShow(false);
            setPromptItem(null);
          }}
          tagSuggestions={eb2}
        />
      ) : null}
      {canUseCommunityPrompts ? (
        <PromptStoreDialogView
          open={ed2}
          setOpen={eu2}
          onSelected={(event) => {
            callback([
              ...(items || []),
              ...event
                .map((item) => ey2.find((item2) => item2.id === item))
                .filter(Boolean)
                .map((item) => ({
                  ...item,
                  id: "pr-" + uuidv4(),
                  lastUsedAt: new Date(),
                  syncedAt: null,
                  tags: item.tag
                    ? [
                        {
                          id: item.tag,
                          name: item.tag,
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
