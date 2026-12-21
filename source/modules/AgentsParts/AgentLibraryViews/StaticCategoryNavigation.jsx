import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { CopyIcon } from "../../icons/CopyIcon.jsx";
import { GridIcon } from "../../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { sx, LockFilledIcon, FolderSearchIcon } from "../../Agents.jsx";
import { ShareIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { cloneValue, isAgentPinned } from "../../ChatUtilities.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { sortAgents } from "../../agents/BuiltInAgentRegistry.jsx";
import {
  Root,
  Viewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
} from "@radix-ui/react-scroll-area";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { AgentsEmptyCreateButtonView } from "../AgentsEmptyCreateButtonView.jsx";
export function renderStaticCategoryNavigation({
  em,
  F,
  ej,
  eu,
  selectedCategory,
  setCharacterListLayout,
  characterListLayout,
  characterListSortBy,
  setCharacterListSortBy,
  setEditingCharacter,
  eo,
  ey,
  S,
  O,
  scheduleSync,
  onShare,
  setDeletedCharacterIDs,
  deleteAllCharacterVersions,
  characterSettings,
  setCharacterSettings,
  eb,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
  onCharacterSelected,
  allowEditCreate,
  k,
  eh,
  setShowAddCharacter,
}) {
  return (
    <div className="relative flex w-full pt-2 pb-8">
      {em || !F || 0 === ej.length ? null : (
        <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden">
          <Root className="h-full w-full -ms-3 ps-1" type="hover">
            <Viewport className="h-full w-full">
              <div
                className="flex flex-col gap-0.5 min-h-[600px] pb-6"
                data-element-id="static-category-navigation"
              >
                {ej.map((e) => (
                  <button
                    data-element-id="agents-category-nav-item"
                    data-element-key={e.id}
                    onClick={() => eu(e.id)}
                    className={sx(
                      selectedCategory === e.id
                        ? "bg-blue-100 dark:bg-gray-600/70"
                        : "hover:bg-gray-200",
                      "text-sm w-full truncate max-w-[180px] text-start font-medium cursor-default px-2 py-2 transition-all rounded-md dark:hover:bg-gray-600/70 focus-visible:outline-blue-500",
                    )}
                    aria-current={selectedCategory === e.id || void 0}
                    key={e.id}
                  >
                    <Trans
                      id="J_hVSQ"
                      values={{
                        0: e.title,
                      }}
                    />
                  </button>
                ))}
              </div>
            </Viewport>
            <ScrollAreaScrollbar
              className="flex select-none p-0.5 transition-colors ease-out dark:hover:bg-gray-800 hover:bg-gray-50 data-[orientation=vertical]:w-2 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2"
              orientation="vertical"
            >
              <ScrollAreaThumb className="flex-1 bg-gray-300 dark:bg-gray-600 rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px]" />
            </ScrollAreaScrollbar>
          </Root>
        </nav>
      )}
      <div className={sx("flex-grow lg:ps-48 lg:ms-5")}>
        {F ? (
          <div className="@container px-6">
            {ej?.length > 0 ? (
              <ReactJsxRuntime.Fragment>
                <div className="flex items-center justify-end space-x-4 mb-2">
                  <div className="text-gray-500 opacity-0 pointer-events-none @[640px]:pointer-events-auto @[640px]:opacity-100 hover:bg-gray-100 group flex sm:justify-center rounded transition-colors w-fit dark:hover:bg-zinc-700">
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
                        data-element-id="agents-layout-button"
                        data-element-key={e.id}
                        onClick={() => setCharacterListLayout(e.id)}
                        className={sx(
                          characterListLayout === e.id
                            ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                            : "",
                          "px-2 py-1.5 rounded h-full",
                        )}
                        key={e.id}
                      >
                        <e.icon className="h-4 w-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                  <select
                    data-element-id="sort-characters"
                    className="block w-fit rounded-md py-1.5 ps-2 pe-8 text-gray-700 dark:text-white border border-gray-200 dark:border-zinc-600 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
                    value={characterListSortBy}
                    onChange={(e) => setCharacterListSortBy(e.target.value)}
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
                </div>
                <div className=" space-y-10 md:space-y-12">
                  {ej.map((t, a) => (
                    <div
                      className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                      id={t.id}
                      key={t.id}
                    >
                      <div className="flex items-center group mb-4">
                        <div className="text-2xl font-semibold">{t.title}</div>
                      </div>
                      {((
                        t,
                        {
                          showButtons = ["clone", "edit", "remove", "share"],
                        } = {},
                      ) => {
                        let a = sortAgents(t, characterListSortBy);
                        return (
                          <div
                            className={sx(
                              "",
                              "list" === characterListLayout
                                ? "grid grid-cols-1 gap-4"
                                : "grid @[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4 grid-cols-1 gap-4",
                            )}
                          >
                            {a.map((t) => {
                              let a =
                                showButtons &&
                                showButtons.length &&
                                "org-system" !== t.type &&
                                "system" !== t.type &&
                                showButtons.includes("edit");
                              return (
                                <div
                                  data-element-id="one-ai-character-block"
                                  data-element-key={t.id}
                                  onClick={() => {
                                    a && setEditingCharacter(t);
                                  }}
                                  className={sx(
                                    a ? "cursor-pointer" : "cursor-default",
                                    "border w-full border-gray-200 rounded-xl overflow-hidden p-4 text-start flex flex-col items-start justify-between hover:shadow-md transition-all dark:border-gray-600",
                                  )}
                                  key={t.id}
                                >
                                  <div className="flex items-start justify-start gap-4 w-full">
                                    <div className="flex-shrink-0">
                                      <ResolvedImageAndCharacterAvatar
                                        character={t}
                                        size="medium"
                                      />
                                    </div>
                                    <div className="flex items-start justify-start gap-1 flex-col">
                                      <div className="leading-5 text-lg font-semibold flex w-full items-center justify-between gap-x-2">
                                        <div className="line-clamp-1 [unicode-bidi:plaintext]">
                                          {t.title}
                                        </div>
                                        {t.premium && !eo ? (
                                          <span
                                            data-tooltip-id="global"
                                            data-tooltip-content={i18n._({
                                              id: "gmIkCC",
                                            })}
                                            className="ms-auto text-orange-500"
                                          >
                                            <LockFilledIcon className="h-4 w-4 shrink-0" />
                                          </span>
                                        ) : null}
                                      </div>
                                      <div className="text-xs text-gray-500 mb-auto whitespace-pre-line line-clamp-2">
                                        {t.description}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center justify-between gap-5 mt-5 pt-3.5 w-full border-t border-gray-100 dark:border-zinc-800">
                                    {showButtons && showButtons.length ? (
                                      <div
                                        data-element-id="agents-card-actions-panel"
                                        data-element-key={t.id}
                                        className="flex items-center"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                        }}
                                      >
                                        {showButtons.includes("clone") &&
                                        "org-system" !== t.type
                                          ? ey({
                                              icon: CopyIcon,
                                              tooltipContent: i18n._({
                                                id: "9UQ730",
                                              }),
                                              onClick: () =>
                                                ((e) => {
                                                  let { title } = e,
                                                    s = {
                                                      ...cloneValue(e),
                                                      syncedAt: void 0,
                                                      title: i18n._({
                                                        id: "d3xB1J",
                                                        values: {
                                                          originalTitle: title,
                                                        },
                                                      }),
                                                      id: "a-" + uuidv4(),
                                                      type: "user",
                                                      sourceID: void 0,
                                                    };
                                                  toast.success(
                                                    i18n._({
                                                      id: "jrFXIj",
                                                    }),
                                                  );
                                                  S([...(O || []), s]);
                                                  scheduleSync();
                                                })(t),
                                            })
                                          : null}
                                        {showButtons.includes("edit") &&
                                        "org-system" !== t.type
                                          ? ey({
                                              disabled: "system" === t.type,
                                              disabledContent: i18n._({
                                                id: "EqTwmj",
                                              }),
                                              icon: EditPencilIcon,
                                              tooltipContent: i18n._({
                                                id: "ePK91l",
                                              }),
                                              onClick: () =>
                                                setEditingCharacter(t),
                                            })
                                          : null}
                                        {showButtons.includes("share") &&
                                        "org-system" !== t.type
                                          ? ey({
                                              disabled: "system" === t.type,
                                              disabledContent: i18n._({
                                                id: "kgSpG5",
                                              }),
                                              icon: ShareIcon,
                                              tooltipContent: i18n._({
                                                id: "Z8lGw6",
                                              }),
                                              onClick: () => onShare(t),
                                            })
                                          : null}
                                        {showButtons.includes("remove") &&
                                        "org-system" !== t.type ? (
                                          <ConfirmationButton
                                            data-element-id="agents-card-delete-button"
                                            data-element-key={t.id}
                                            onConfirmed={() => {
                                              S((e) =>
                                                e.filter((e) => e.id !== t.id),
                                              );
                                              setDeletedCharacterIDs((e) => [
                                                ...e,
                                                t.id,
                                              ]);
                                              scheduleSync();
                                              deleteAllCharacterVersions();
                                            }}
                                            className="text-red-500 p-1.5 focus-visible:outline-red-500"
                                            confirmText={() => (
                                              <span
                                                aria-label={i18n._({
                                                  id: "BTpdhg",
                                                })}
                                                data-tooltip-content={i18n._({
                                                  id: "BTpdhg",
                                                })}
                                                data-tooltip-id="global"
                                                className="p-1.5 -m-1.5 text-sm font-medium block leading-4"
                                              >
                                                <Trans id="Aqw8Kb" />
                                              </span>
                                            )}
                                          >
                                            <span
                                              aria-label={i18n._({
                                                id: "t_YqKh",
                                              })}
                                              data-tooltip-content={i18n._({
                                                id: "t_YqKh",
                                              })}
                                              data-tooltip-id="global"
                                              className="p-1.5 -m-1.5 block text-gray-400 hover:text-red-500 dark:hover:text-red-500"
                                            >
                                              <TrashIcon className="h-[18px] w-[18px]" />
                                            </span>
                                          </ConfirmationButton>
                                        ) : null}
                                        {showButtons?.includes("add") ? null : (
                                          <button
                                            data-element-id="agents-card-pin-button"
                                            data-element-key={t.id}
                                            className={sx(
                                              isAgentPinned({
                                                character: t,
                                                characterSettings,
                                              })
                                                ? "text-blue-500 opacity-100"
                                                : "text-gray-400 hover:text-black dark:hover:text-white",
                                              "p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none",
                                            )}
                                            id={`pin-character-${t.id}`}
                                            onClick={(e) => {
                                              let s;
                                              e.stopPropagation();
                                              if (
                                                "org-system" === t.type ||
                                                "system" === t.type
                                              ) {
                                                s = characterSettings[t.id]
                                                  ? !characterSettings[t.id]
                                                      ?.pinned
                                                  : !t.pinned;
                                                setCharacterSettings({
                                                  ...characterSettings,
                                                  [t.id]: {
                                                    ...(characterSettings[
                                                      t.id
                                                    ] || {}),
                                                    pinned: s,
                                                  },
                                                });
                                              } else {
                                                s = !t.pinned;
                                                eb({
                                                  ...t,
                                                  pinned: s,
                                                });
                                              }
                                              pinnedCharacterOrder &&
                                                Array.isArray(
                                                  pinnedCharacterOrder,
                                                ) &&
                                                setPinnedCharacterOrder((e) =>
                                                  s
                                                    ? [...e, t.id]
                                                    : e.filter(
                                                        (e) => e !== t.id,
                                                      ),
                                                );
                                            }}
                                            data-tooltip-id="global"
                                            data-tooltip-content={
                                              isAgentPinned({
                                                character: t,
                                                characterSettings,
                                              })
                                                ? i18n._({
                                                    id: "Vl0t8k",
                                                  })
                                                : i18n._({
                                                    id: "NGcwCb",
                                                  })
                                            }
                                            aria-label={
                                              isAgentPinned({
                                                character: t,
                                                characterSettings,
                                              })
                                                ? i18n._({
                                                    id: "Vl0t8k",
                                                  })
                                                : i18n._({
                                                    id: "NGcwCb",
                                                  })
                                            }
                                          >
                                            {isAgentPinned({
                                              character: t,
                                              characterSettings,
                                            }) ? (
                                              <PinFilledIcon className="w-[18px] h-[18px]" />
                                            ) : (
                                              <PinOutlineIcon className="w-[18px] h-[18px]" />
                                            )}
                                          </button>
                                        )}
                                      </div>
                                    ) : null}
                                    <button
                                      data-element-id="chat-with-agent-button"
                                      onClick={() => {
                                        setTimeout(() => {
                                          S((e) =>
                                            e.map((e) =>
                                              e.id !== t.id
                                                ? e
                                                : {
                                                    ...e,
                                                    lastUsedAt: new Date(),
                                                  },
                                            ),
                                          );
                                        }, 1e3);
                                        onCharacterSelected(t);
                                      }}
                                      style={{
                                        boxShadow:
                                          "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
                                      }}
                                      className="whitespace-nowrap ms-auto text-xs font-medium text-gray-600 hover:text-black px-2.5 py-1 bg-gray-100 hover:bg-gray-200 transition-all dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-600 dark:bg-gray-700 rounded-full focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none"
                                    >
                                      <Trans id="Qy8_Ab" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })(t.data, {
                        showButtons: allowEditCreate
                          ? ["clone", "edit", "remove", "share"]
                          : [],
                      })}
                    </div>
                  ))}
                </div>
              </ReactJsxRuntime.Fragment>
            ) : null}
          </div>
        ) : null}
      </div>
      {F && ej?.length === 0 ? (
        <div className="-ms-[50%] pt-10 w-full mx-auto flex flex-col items-center justify-center gap-2 text-gray-600 dark:text-gray-300">
          {k ? (
            <ReactJsxRuntime.Fragment>
              <FolderSearchIcon className="h-10 w-10 text-gray-400" />
              <Trans
                id="ypvWKm"
                values={{
                  debouncedSearch: k,
                }}
              />
            </ReactJsxRuntime.Fragment>
          ) : (
            <div className="min-h-[70vh] py-8 flex items-center justify-center">
              <AgentsEmptyCreateButtonView
                canAddNew={eh}
                onCreateClick={() => setShowAddCharacter(true)}
              />
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
