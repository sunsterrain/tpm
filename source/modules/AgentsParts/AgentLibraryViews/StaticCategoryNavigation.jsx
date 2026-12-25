import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { CopyIcon } from "../../icons/CopyIcon.jsx";
import { GridIcon } from "../../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { LockFilledIcon, FolderSearchIcon } from "../../Agents.jsx";
import { ShareIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { v4 as uuidv4 } from "uuid";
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
import { AgentsEmptyCreateButton } from "../AgentsEmptyCreateButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function StaticCategoryNavigation({
  mustSignIn,
  showAgents,
  filteredAgents,
  handleClick: handleSelectAgent,
  selectedCategory,
  setCharacterListLayout,
  characterListLayout,
  characterListSortBy,
  setCharacterListSortBy,
  setEditingCharacter,
  canUsePremiumAgents,
  renderAgentAction,
  setUserCharacters,
  userCharacters,
  scheduleSync,
  onShare,
  setDeletedCharacterIDs,
  deleteAllCharacterVersions,
  characterSettings,
  setCharacterSettings,
  handleUpdate,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
  onCharacterSelected,
  allowEditCreate,
  debouncedValue,
  isChatFeatureEnabledResult: canAddNew,
  setShowAddCharacter,
}) {
  return (
    <Row position="relative" fullWidth pt="2" pb="8" align="none">
      {mustSignIn || !showAgents || filteredAgents.length === 0 ? null : (
        <nav className="h-5/6 fixed ms-6 w-48 lg:block hidden">
          <Root className="h-full w-full -ms-3 ps-1" type="hover">
            <Viewport className="h-full w-full">
              <Column
                gap="0.5"
                className="min-h-[600px]"
                pb="6"
                data-element-id="static-category-navigation"
              >
                {filteredAgents.map((agent) => (
                  <Button
                    data-element-id="agents-category-nav-item"
                    data-element-key={agent.id}
                    onClick={() => handleSelectAgent(agent.id)}
                    padding="slim"
                    rounded="md"
                    weight="medium"
                    fullWidth
                    transition="all"
                    scale="sm"
                    align="start"
                    cursor="default"
                    truncate
                    outlineColor="blueBright"
                    className={joinClassNames(
                      "max-w-[180px] dark:hover:bg-gray-600/70",
                      selectedCategory === agent.id
                        ? "bg-blue-100 dark:bg-gray-600/70"
                        : "hover:bg-gray-200",
                    )}
                    aria-current={selectedCategory === agent.id || undefined}
                    key={agent.id}
                  >
                    <Trans
                      id="J_hVSQ"
                      /* {0} */ values={{
                        0: agent.title,
                      }}
                    />
                  </Button>
                ))}
              </Column>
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
      <div className={joinClassNames("flex-grow lg:ps-48 lg:ms-5")}>
        {showAgents ? (
          <ContainerBox px="6">
            {filteredAgents?.length > 0 ? (
              <>
                <Row justify="end" spaceX="4" mb="2">
                  <Stack
                    hoverFill="grayZinc"
                    layout="row"
                    rounded="base"
                    fitWidth
                    group
                    tone="captionGray"
                    transition="colors"
                    clickThrough
                    opacity="none"
                    justifySm="center"
                    className="@[640px]:pointer-events-auto @[640px]:opacity-100"
                  >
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
                        className={joinClassNames(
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
                  </Stack>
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
                      <Trans id="MHrjPM" /* Title */ />
                    </option>
                    <option value="lastUsedAt">
                      <Trans id="tKCBU0" /* Last Used */ />
                    </option>
                    <option value="createdAt">
                      <Trans id="JwWiPD" /* Last Created */ />
                    </option>
                  </select>
                </Row>
                <Stack space="10" spaceMd="12">
                  {filteredAgents.map((agent, index) => (
                    <div
                      className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                      id={agent.id}
                      key={agent.id}
                    >
                      <Row group mb="4">
                        <Box textSize="2xl" weight="semibold">
                          {agent.title}
                        </Box>
                      </Row>
                      {((
                        agents,
                        {
                          showButtons = ["clone", "edit", "remove", "share"],
                        } = {},
                      ) => {
                        const items = sortAgents(agents, characterListSortBy);
                        return (
                          <Stack
                            layout="grid"
                            gap="4"
                            columns="1"
                            className={
                              characterListLayout === "list"
                                ? ""
                                : "@[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4"
                            }
                          >
                            {items.map((character) => {
                              const length =
                                showButtons &&
                                showButtons.length &&
                                character.type !== "org-system" &&
                                character.type !== "system" &&
                                showButtons.includes("edit");
                              return (
                                <Stack
                                  data-element-id="one-ai-character-block"
                                  data-element-key={character.id}
                                  onClick={() => {
                                    if (length) {
                                      setEditingCharacter(character);
                                    }
                                  }}
                                  layout="column"
                                  line="grayMid"
                                  align="start"
                                  justify="between"
                                  fullWidth
                                  padding="4"
                                  rounded="xl"
                                  textAlign="start"
                                  overflow="hidden"
                                  bordered
                                  transition="all"
                                  cursor={length ? "pointer" : "default"}
                                  className="hover:shadow-md"
                                  key={character.id}
                                >
                                  <Row
                                    align="start"
                                    justify="start"
                                    gap="4"
                                    fullWidth
                                  >
                                    <Stack shrinkNone>
                                      <ResolvedImageAndCharacterAvatar
                                        character={character}
                                        size="medium"
                                      />
                                    </Stack>
                                    <Column
                                      align="start"
                                      justify="start"
                                      gap="1"
                                    >
                                      <SplitRow
                                        leading="5"
                                        textSize="lg"
                                        weight="semibold"
                                        fullWidth
                                        gapX="2"
                                      >
                                        <div className="line-clamp-1 [unicode-bidi:plaintext]">
                                          {character.title}
                                        </div>
                                        {character.premium &&
                                        !canUsePremiumAgents ? (
                                          <Text
                                            data-tooltip-id="global"
                                            data-tooltip-content={i18n._({
                                              id: "gmIkCC" /* This is a premium agent. Please buy a license to chat with it. */,
                                            })}
                                            tone="warning"
                                            ms="auto"
                                          >
                                            <LockFilledIcon className="h-4 w-4 shrink-0" />
                                          </Text>
                                        ) : null}
                                      </SplitRow>
                                      <Box
                                        textSize="xs"
                                        tone="captionGray"
                                        lineClamp="2"
                                        preLine
                                        className="mb-auto"
                                      >
                                        {character.description}
                                      </Box>
                                    </Column>
                                  </Row>
                                  <SplitRow
                                    gap="5"
                                    mt="5"
                                    pt="3.5"
                                    fullWidth
                                    borderTop
                                    line="grayFaint"
                                    className="dark:border-zinc-800"
                                  >
                                    {showButtons && showButtons.length ? (
                                      <Row
                                        data-element-id="agents-card-actions-panel"
                                        data-element-key={character.id}
                                        onClick={(event) => {
                                          event.stopPropagation();
                                        }}
                                      >
                                        {showButtons.includes("clone") &&
                                        character.type !== "org-system"
                                          ? renderAgentAction({
                                              icon: CopyIcon,
                                              tooltipContent: i18n._({
                                                id: "9UQ730" /* Clone */,
                                              }),
                                              onClick: () =>
                                                ((categoryAgent) => {
                                                  const { title } =
                                                    categoryAgent;
                                                  const options = {
                                                    ...cloneValue(
                                                      categoryAgent,
                                                    ),
                                                    syncedAt: undefined,
                                                    title: i18n._({
                                                      id: "d3xB1J" /* {originalTitle} (New Copy) */,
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
                                                      id: "jrFXIj" /* Agent cloned successfully */,
                                                    }),
                                                  );
                                                  setUserCharacters([
                                                    ...(userCharacters || []),
                                                    options,
                                                  ]);
                                                  scheduleSync();
                                                })(character),
                                            })
                                          : null}
                                        {showButtons.includes("edit") &&
                                        character.type !== "org-system"
                                          ? renderAgentAction({
                                              disabled:
                                                character.type === "system",
                                              disabledContent: i18n._({
                                                id: "EqTwmj" /* You cannot edit the system AI agents. Please clone them to make changes. */,
                                              }),
                                              icon: EditPencilIcon,
                                              tooltipContent: i18n._({
                                                id: "ePK91l" /* Edit */,
                                              }),
                                              onClick: () =>
                                                setEditingCharacter(character),
                                            })
                                          : null}
                                        {showButtons.includes("share") &&
                                        character.type !== "org-system"
                                          ? renderAgentAction({
                                              disabled:
                                                character.type === "system",
                                              disabledContent: i18n._({
                                                id: "kgSpG5" /* You cannot share the system AI agents. Please clone them to share. */,
                                              }),
                                              icon: ShareIcon,
                                              tooltipContent: i18n._({
                                                id: "Z8lGw6" /* Share */,
                                              }),
                                              onClick: () => onShare(character),
                                            })
                                          : null}
                                        {showButtons.includes("remove") &&
                                        character.type !== "org-system" ? (
                                          <ConfirmationButton
                                            data-element-id="agents-card-delete-button"
                                            data-element-key={character.id}
                                            onConfirmed={() => {
                                              setUserCharacters(
                                                (previousUserCharacters) =>
                                                  previousUserCharacters.filter(
                                                    (previousUserCharacter) =>
                                                      previousUserCharacter.id !==
                                                      character.id,
                                                  ),
                                              );
                                              setDeletedCharacterIDs(
                                                (
                                                  previousDeletedCharacterIDs,
                                                ) => [
                                                  ...previousDeletedCharacterIDs,
                                                  character.id,
                                                ],
                                              );
                                              scheduleSync();
                                              deleteAllCharacterVersions();
                                            }}
                                            padding="iconLg"
                                            tone="error"
                                            outlineColor="red"
                                            confirmText={() => (
                                              <Text
                                                aria-label={i18n._({
                                                  id: "BTpdhg" /* Click to confirm */,
                                                })}
                                                data-tooltip-content={i18n._({
                                                  id: "BTpdhg" /* Click to confirm */,
                                                })}
                                                data-tooltip-id="global"
                                                padding="1.5"
                                                pull="1.5"
                                                scale="sm"
                                                weight="medium"
                                                block
                                                extraClassName="leading-4"
                                              >
                                                <Trans
                                                  id="Aqw8Kb" /* Sure? */
                                                />
                                              </Text>
                                            )}
                                          >
                                            <Text
                                              aria-label={i18n._({
                                                id: "t_YqKh" /* Remove */,
                                              })}
                                              data-tooltip-content={i18n._({
                                                id: "t_YqKh" /* Remove */,
                                              })}
                                              data-tooltip-id="global"
                                              tone="grayFaint"
                                              block
                                              padding="1.5"
                                              pull="1.5"
                                              className="hover:text-red-500 dark:hover:text-red-500"
                                            >
                                              <TrashIcon className="h-[18px] w-[18px]" />
                                            </Text>
                                          </ConfirmationButton>
                                        ) : null}
                                        {showButtons?.includes("add") ? null : (
                                          <Button
                                            data-element-id="agents-card-pin-button"
                                            data-element-key={character.id}
                                            padding="iconLg"
                                            outlineOffset
                                            blockedWhenDisabled
                                            outlineColor="blueBright"
                                            disabledTone="pale"
                                            className={joinClassNames(
                                              "disabled:select-none",
                                              isAgentPinned({
                                                character,
                                                characterSettings,
                                              })
                                                ? "text-blue-500 opacity-100"
                                                : "text-gray-400 hover:text-black dark:hover:text-white",
                                            )}
                                            id={`pin-character-${character.id}`}
                                            onClick={(event) => {
                                              let isMissing;
                                              event.stopPropagation();
                                              if (
                                                character.type ===
                                                  "org-system" ||
                                                character.type === "system"
                                              ) {
                                                isMissing = characterSettings[
                                                  character.id
                                                ]
                                                  ? !characterSettings[
                                                      character.id
                                                    ]?.pinned
                                                  : !character.pinned;
                                                setCharacterSettings({
                                                  ...characterSettings,
                                                  [character.id]: {
                                                    ...(characterSettings[
                                                      character.id
                                                    ] || {}),
                                                    pinned: isMissing,
                                                  },
                                                });
                                              } else {
                                                isMissing = !character.pinned;
                                                handleUpdate({
                                                  ...character,
                                                  pinned: isMissing,
                                                });
                                              }
                                              if (
                                                pinnedCharacterOrder &&
                                                Array.isArray(
                                                  pinnedCharacterOrder,
                                                )
                                              ) {
                                                setPinnedCharacterOrder(
                                                  (
                                                    previousPinnedCharacterOrder,
                                                  ) =>
                                                    isMissing
                                                      ? [
                                                          ...previousPinnedCharacterOrder,
                                                          character.id,
                                                        ]
                                                      : previousPinnedCharacterOrder.filter(
                                                          (characterID) =>
                                                            characterID !==
                                                            character.id,
                                                        ),
                                                );
                                              }
                                            }}
                                            data-tooltip-id="global"
                                            data-tooltip-content={
                                              isAgentPinned({
                                                character,
                                                characterSettings,
                                              })
                                                ? i18n._({
                                                    id: "Vl0t8k" /* Unpin this AI agent on the main page */,
                                                  })
                                                : i18n._({
                                                    id: "NGcwCb" /* Pin this AI agent on the main page */,
                                                  })
                                            }
                                            aria-label={
                                              isAgentPinned({
                                                character,
                                                characterSettings,
                                              })
                                                ? i18n._({
                                                    id: "Vl0t8k" /* Unpin this AI agent on the main page */,
                                                  })
                                                : i18n._({
                                                    id: "NGcwCb" /* Pin this AI agent on the main page */,
                                                  })
                                            }
                                          >
                                            {isAgentPinned({
                                              character,
                                              characterSettings,
                                            }) ? (
                                              <PinFilledIcon className="w-[18px] h-[18px]" />
                                            ) : (
                                              <PinOutlineIcon className="w-[18px] h-[18px]" />
                                            )}
                                          </Button>
                                        )}
                                      </Row>
                                    ) : null}
                                    <Button
                                      data-element-id="chat-with-agent-button"
                                      onClick={() => {
                                        setTimeout(() => {
                                          setUserCharacters(
                                            (previousUserCharacters) =>
                                              previousUserCharacters.map(
                                                (previousUserCharacter) =>
                                                  previousUserCharacter.id !==
                                                  character.id
                                                    ? previousUserCharacter
                                                    : {
                                                        ...previousUserCharacter,
                                                        lastUsedAt: new Date(),
                                                      },
                                              ),
                                          );
                                        }, 1e3);
                                        onCharacterSelected(character);
                                      }}
                                      style={{
                                        boxShadow:
                                          "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px",
                                      }}
                                      padding="tight"
                                      tone="grayQuiet"
                                      fill="grayDim"
                                      hoverFill="grayStrong"
                                      hoverTone="black"
                                      rounded="full"
                                      weight="medium"
                                      transition="all"
                                      scale="xs"
                                      wrap="nowrap"
                                      outlineOffset
                                      blockedWhenDisabled
                                      ms="auto"
                                      outlineColor="blueBright"
                                      disabledTone="pale"
                                      className="disabled:select-none"
                                    >
                                      <Trans id="Qy8_Ab" /* Chat now */ />
                                    </Button>
                                  </SplitRow>
                                </Stack>
                              );
                            })}
                          </Stack>
                        );
                      })(agent.data, {
                        showButtons: allowEditCreate
                          ? ["clone", "edit", "remove", "share"]
                          : [],
                      })}
                    </div>
                  ))}
                </Stack>
              </>
            ) : null}
          </ContainerBox>
        ) : null}
      </div>
      {showAgents && filteredAgents?.length === 0 ? (
        <Column
          className="-ms-[50%]"
          pt="10"
          fullWidth
          mx="auto"
          align="center"
          justify="center"
          gap="2"
          extraClassName="text-gray-600 dark:text-gray-300"
        >
          {debouncedValue ? (
            <>
              <FolderSearchIcon className="h-10 w-10 text-gray-400" />
              <Trans
                id="ypvWKm"
                /* No AI agents found for "{debouncedSearch}" */ values={{
                  debouncedSearch: debouncedValue,
                }}
              />
            </>
          ) : (
            <CenteredRow className="min-h-[70vh]" py="8">
              <AgentsEmptyCreateButton
                canAddNew={canAddNew}
                onCreateClick={() => setShowAddCharacter(true)}
              />
            </CenteredRow>
          )}
        </Column>
      ) : null}
    </Row>
  );
}
