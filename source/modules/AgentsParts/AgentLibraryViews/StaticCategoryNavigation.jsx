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
import { Stack } from "../../components/ui/Stack.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function StaticCategoryNavigation({
  em: em2,
  F: F10,
  ej: ej2,
  eu: eu2,
  selectedCategory,
  setCharacterListLayout,
  characterListLayout,
  characterListSortBy,
  setCharacterListSortBy,
  setEditingCharacter,
  eo: eo2,
  ey: ey2,
  S: S10,
  O: O10,
  scheduleSync,
  onShare,
  setDeletedCharacterIDs,
  deleteAllCharacterVersions,
  characterSettings,
  setCharacterSettings,
  eb: eb2,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
  onCharacterSelected,
  allowEditCreate,
  k: value,
  eh: eh2,
  setShowAddCharacter,
}) {
  return (
    <Stack position="relative" layout="row" fullWidth pt="2" pb="8">
      {em2 || !F10 || ej2.length === 0 ? null : (
        <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden">
          <Root className="h-full w-full -ms-3 ps-1" type="hover">
            <Viewport className="h-full w-full">
              <Stack
                layout="column"
                gap="0.5"
                className="min-h-[600px]"
                pb="6"
                data-element-id="static-category-navigation"
              >
                {ej2.map((item) => (
                  <button
                    data-element-id="agents-category-nav-item"
                    data-element-key={item.id}
                    onClick={() => eu2(item.id)}
                    className={sx(
                      selectedCategory === item.id
                        ? "bg-blue-100 dark:bg-gray-600/70"
                        : "hover:bg-gray-200",
                      "text-sm w-full truncate max-w-[180px] text-start font-medium cursor-default px-2 py-2 transition-all rounded-md dark:hover:bg-gray-600/70 focus-visible:outline-blue-500",
                    )}
                    aria-current={selectedCategory === item.id || undefined}
                    key={item.id}
                  >
                    <Trans
                      id="J_hVSQ"
                      values={{
                        0: item.title,
                      }}
                    />
                  </button>
                ))}
              </Stack>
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
        {F10 ? (
          <ContainerBox px="6">
            {ej2?.length > 0 ? (
              <ReactJsxRuntime.Fragment>
                <Stack
                  layout="row"
                  align="center"
                  justify="end"
                  spaceX="4"
                  mb="2"
                >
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
                    ].map((item) => (
                      <button
                        data-element-id="agents-layout-button"
                        data-element-key={item.id}
                        onClick={() => setCharacterListLayout(item.id)}
                        className={sx(
                          characterListLayout === item.id
                            ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                            : "",
                          "px-2 py-1.5 rounded h-full",
                        )}
                        key={item.id}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                  <select
                    data-element-id="sort-characters"
                    className="block w-fit rounded-md py-1.5 ps-2 pe-8 text-gray-700 dark:text-white border border-gray-200 dark:border-zinc-600 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
                    value={characterListSortBy}
                    onChange={(event) =>
                      setCharacterListSortBy(event.target.value)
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
                  </select>
                </Stack>
                <Stack space="10" spaceMd="12">
                  {ej2.map((item, index) => (
                    <div
                      className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                      id={item.id}
                      key={item.id}
                    >
                      <Stack layout="row" align="center" group mb="4">
                        <div className="text-2xl font-semibold">
                          {item.title}
                        </div>
                      </Stack>
                      {((
                        value2,
                        {
                          showButtons = ["clone", "edit", "remove", "share"],
                        } = {},
                      ) => {
                        let items = sortAgents(value2, characterListSortBy);
                        return (
                          <div
                            className={sx(
                              "",
                              characterListLayout === "list"
                                ? "grid grid-cols-1 gap-4"
                                : "grid @[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4 grid-cols-1 gap-4",
                            )}
                          >
                            {items.map((item2) => {
                              let length =
                                showButtons &&
                                showButtons.length &&
                                item2.type !== "org-system" &&
                                item2.type !== "system" &&
                                showButtons.includes("edit");
                              return (
                                <div
                                  data-element-id="one-ai-character-block"
                                  data-element-key={item2.id}
                                  onClick={() => {
                                    length && setEditingCharacter(item2);
                                  }}
                                  className={sx(
                                    length
                                      ? "cursor-pointer"
                                      : "cursor-default",
                                    "border w-full border-gray-200 rounded-xl overflow-hidden p-4 text-start flex flex-col items-start justify-between hover:shadow-md transition-all dark:border-gray-600",
                                  )}
                                  key={item2.id}
                                >
                                  <Stack
                                    layout="row"
                                    align="start"
                                    justify="start"
                                    gap="4"
                                    fullWidth
                                  >
                                    <Stack shrinkNone>
                                      <ResolvedImageAndCharacterAvatar
                                        character={item2}
                                        size="medium"
                                      />
                                    </Stack>
                                    <Stack
                                      layout="column"
                                      align="start"
                                      justify="start"
                                      gap="1"
                                    >
                                      <Stack
                                        className="leading-5"
                                        textSize="lg"
                                        weight="semibold"
                                        layout="row"
                                        fullWidth
                                        align="center"
                                        justify="between"
                                        gapX="2"
                                      >
                                        <div className="line-clamp-1 [unicode-bidi:plaintext]">
                                          {item2.title}
                                        </div>
                                        {item2.premium && !eo2 ? (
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
                                      </Stack>
                                      <div className="text-xs text-gray-500 mb-auto whitespace-pre-line line-clamp-2">
                                        {item2.description}
                                      </div>
                                    </Stack>
                                  </Stack>
                                  <Stack
                                    layout="row"
                                    align="center"
                                    justify="between"
                                    gap="5"
                                    mt="5"
                                    pt="3.5"
                                    fullWidth
                                    borderTop
                                    className="border-gray-100 dark:border-zinc-800"
                                  >
                                    {showButtons && showButtons.length ? (
                                      <Stack
                                        data-element-id="agents-card-actions-panel"
                                        data-element-key={item2.id}
                                        layout="row"
                                        align="center"
                                        onClick={(event) => {
                                          event.stopPropagation();
                                        }}
                                      >
                                        {showButtons.includes("clone") &&
                                        item2.type !== "org-system"
                                          ? ey2({
                                              icon: CopyIcon,
                                              tooltipContent: i18n._({
                                                id: "9UQ730",
                                              }),
                                              onClick: () =>
                                                ((value3) => {
                                                  let { title } = value3,
                                                    options = {
                                                      ...cloneValue(value3),
                                                      syncedAt: undefined,
                                                      title: i18n._({
                                                        id: "d3xB1J",
                                                        values: {
                                                          originalTitle: title,
                                                        },
                                                      }),
                                                      id: "a-" + uuidv4(),
                                                      type: "user",
                                                      sourceID: undefined,
                                                    };
                                                  toast.success(
                                                    i18n._({
                                                      id: "jrFXIj",
                                                    }),
                                                  );
                                                  S10([
                                                    ...(O10 || []),
                                                    options,
                                                  ]);
                                                  scheduleSync();
                                                })(item2),
                                            })
                                          : null}
                                        {showButtons.includes("edit") &&
                                        item2.type !== "org-system"
                                          ? ey2({
                                              disabled: item2.type === "system",
                                              disabledContent: i18n._({
                                                id: "EqTwmj",
                                              }),
                                              icon: EditPencilIcon,
                                              tooltipContent: i18n._({
                                                id: "ePK91l",
                                              }),
                                              onClick: () =>
                                                setEditingCharacter(item2),
                                            })
                                          : null}
                                        {showButtons.includes("share") &&
                                        item2.type !== "org-system"
                                          ? ey2({
                                              disabled: item2.type === "system",
                                              disabledContent: i18n._({
                                                id: "kgSpG5",
                                              }),
                                              icon: ShareIcon,
                                              tooltipContent: i18n._({
                                                id: "Z8lGw6",
                                              }),
                                              onClick: () => onShare(item2),
                                            })
                                          : null}
                                        {showButtons.includes("remove") &&
                                        item2.type !== "org-system" ? (
                                          <ConfirmationButton
                                            data-element-id="agents-card-delete-button"
                                            data-element-key={item2.id}
                                            onConfirmed={() => {
                                              S10((items2) =>
                                                items2.filter(
                                                  (item3) =>
                                                    item3.id !== item2.id,
                                                ),
                                              );
                                              setDeletedCharacterIDs(
                                                (
                                                  previousDeletedCharacterIDs,
                                                ) => [
                                                  ...previousDeletedCharacterIDs,
                                                  item2.id,
                                                ],
                                              );
                                              scheduleSync();
                                              deleteAllCharacterVersions();
                                            }}
                                            className="text-red-500 p-1.5 focus-visible:outline-red-500"
                                            confirmText={() => (
                                              <Text
                                                aria-label={i18n._({
                                                  id: "BTpdhg",
                                                })}
                                                data-tooltip-content={i18n._({
                                                  id: "BTpdhg",
                                                })}
                                                data-tooltip-id="global"
                                                padding="1.5"
                                                className="-m-1.5"
                                                scale="sm"
                                                weight="medium"
                                                block
                                                extraClassName="leading-4"
                                              >
                                                <Trans id="Aqw8Kb" />
                                              </Text>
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
                                            data-element-key={item2.id}
                                            className={sx(
                                              isAgentPinned({
                                                character: item2,
                                                characterSettings,
                                              })
                                                ? "text-blue-500 opacity-100"
                                                : "text-gray-400 hover:text-black dark:hover:text-white",
                                              "p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none",
                                            )}
                                            id={`pin-character-${item2.id}`}
                                            onClick={(event) => {
                                              let isMissing;
                                              event.stopPropagation();
                                              if (
                                                item2.type === "org-system" ||
                                                item2.type === "system"
                                              ) {
                                                isMissing = characterSettings[
                                                  item2.id
                                                ]
                                                  ? !characterSettings[item2.id]
                                                      ?.pinned
                                                  : !item2.pinned;
                                                setCharacterSettings({
                                                  ...characterSettings,
                                                  [item2.id]: {
                                                    ...(characterSettings[
                                                      item2.id
                                                    ] || {}),
                                                    pinned: isMissing,
                                                  },
                                                });
                                              } else {
                                                isMissing = !item2.pinned;
                                                eb2({
                                                  ...item2,
                                                  pinned: isMissing,
                                                });
                                              }
                                              pinnedCharacterOrder &&
                                                Array.isArray(
                                                  pinnedCharacterOrder,
                                                ) &&
                                                setPinnedCharacterOrder(
                                                  (
                                                    previousPinnedCharacterOrder,
                                                  ) =>
                                                    isMissing
                                                      ? [
                                                          ...previousPinnedCharacterOrder,
                                                          item2.id,
                                                        ]
                                                      : previousPinnedCharacterOrder.filter(
                                                          (item3) =>
                                                            item3 !== item2.id,
                                                        ),
                                                );
                                            }}
                                            data-tooltip-id="global"
                                            data-tooltip-content={
                                              isAgentPinned({
                                                character: item2,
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
                                                character: item2,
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
                                              character: item2,
                                              characterSettings,
                                            }) ? (
                                              <PinFilledIcon className="w-[18px] h-[18px]" />
                                            ) : (
                                              <PinOutlineIcon className="w-[18px] h-[18px]" />
                                            )}
                                          </button>
                                        )}
                                      </Stack>
                                    ) : null}
                                    <button
                                      data-element-id="chat-with-agent-button"
                                      onClick={() => {
                                        setTimeout(() => {
                                          S10((items2) =>
                                            items2.map((item3) =>
                                              item3.id !== item2.id
                                                ? item3
                                                : {
                                                    ...item3,
                                                    lastUsedAt: new Date(),
                                                  },
                                            ),
                                          );
                                        }, 1e3);
                                        onCharacterSelected(item2);
                                      }}
                                      style={{
                                        boxShadow:
                                          "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
                                      }}
                                      className="whitespace-nowrap ms-auto text-xs font-medium text-gray-600 hover:text-black px-2.5 py-1 bg-gray-100 hover:bg-gray-200 transition-all dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-600 dark:bg-gray-700 rounded-full focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 disabled:select-none"
                                    >
                                      <Trans id="Qy8_Ab" />
                                    </button>
                                  </Stack>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })(item.data, {
                        showButtons: allowEditCreate
                          ? ["clone", "edit", "remove", "share"]
                          : [],
                      })}
                    </div>
                  ))}
                </Stack>
              </ReactJsxRuntime.Fragment>
            ) : null}
          </ContainerBox>
        ) : null}
      </div>
      {F10 && ej2?.length === 0 ? (
        <Stack
          className="-ms-[50%]"
          pt="10"
          fullWidth
          mx="auto"
          layout="column"
          align="center"
          justify="center"
          gap="2"
          extraClassName="text-gray-600 dark:text-gray-300"
        >
          {value ? (
            <ReactJsxRuntime.Fragment>
              <FolderSearchIcon className="h-10 w-10 text-gray-400" />
              <Trans
                id="ypvWKm"
                values={{
                  debouncedSearch: value,
                }}
              />
            </ReactJsxRuntime.Fragment>
          ) : (
            <Stack
              className="min-h-[70vh]"
              py="8"
              layout="row"
              align="center"
              justify="center"
            >
              <AgentsEmptyCreateButtonView
                canAddNew={eh2}
                onCreateClick={() => setShowAddCharacter(true)}
              />
            </Stack>
          )}
        </Stack>
      ) : null}
    </Stack>
  );
}
