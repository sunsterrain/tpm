import { PinOutlineIcon } from "../../shared/icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../shared/icons/PinFilledIcon.jsx";
import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.jsx";
import { GridIcon } from "../../shared/icons/GridIcon.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";
import { LockFilledIcon, FolderSearchIcon } from "./AgentsPageElements.jsx";
import { ShareIcon } from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { v4 as uuidv4 } from "uuid";
import { cloneValue } from "../../shared/utils/data.js";
import { isAgentPinned } from "./agents.js";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { sortAgents } from "./BuiltInAgentRegistry.js";
import { Root, Viewport } from "@radix-ui/react-scroll-area";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { AgentsEmptyCreateButton } from "./AgentsEmptyCreateButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { DeleteConfirmText } from "../../shared/ui/text/DeleteConfirmText.jsx";
import { DeleteIconSlot } from "../../shared/ui/text/DeleteIconSlot.jsx";
import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.jsx";
import {
  AgentCardDescription,
  AgentCardTitleRow,
  AgentsCardPinButton,
  AgentsCategoryNavItem,
  CategoryNavigation,
  CategoryScrollThumb,
  CategoryScrollbar,
  CategoryTabsRow,
  CloneRow,
  NoAgentsFoundColumn,
  OneAiCharacterBlockSection,
  PremiumAgentNotice,
  SortCharactersSelect,
  ViewModeSwitch,
} from "./StaticCategoryNavigationElements.jsx";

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
    <CategoryTabsRow>
      {mustSignIn || !showAgents || filteredAgents.length === 0 ? null : (
        <CategoryNavigation>
          <Root className="h-full w-full -ms-3 ps-1" type="hover">
            <Viewport className="h-full w-full">
              <Column
                gap="0.5"
                className="min-h-[600px]"
                pb="6"
                data-element-id="static-category-navigation"
              >
                {filteredAgents.map((agent) => (
                  <AgentsCategoryNavItem
                    data-element-id="agents-category-nav-item"
                    data-element-key={agent.id}
                    onClick={() => handleSelectAgent(agent.id)}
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
                  </AgentsCategoryNavItem>
                ))}
              </Column>
            </Viewport>
            <CategoryScrollbar orientation="vertical">
              <CategoryScrollThumb />
            </CategoryScrollbar>
          </Root>
        </CategoryNavigation>
      )}
      <div className={joinClassNames("flex-grow lg:ps-48 lg:ms-5")}>
        {showAgents ? (
          <ContainerBox px="6">
            {filteredAgents?.length > 0 ? (
              <>
                <Row justify="end" spaceX="4" mb="2">
                  <ViewModeSwitch>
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
                  </ViewModeSwitch>
                  <SortCharactersSelect
                    data-element-id="sort-characters"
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
                  </SortCharactersSelect>
                </Row>
                <Stack space="10" spaceMd="12">
                  {filteredAgents.map((agent, index) => {
                    const renderAgentList = (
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
                              <OneAiCharacterBlockSection
                                data-element-id="one-ai-character-block"
                                data-element-key={character.id}
                                onClick={() => {
                                  if (length) {
                                    setEditingCharacter(character);
                                  }
                                }}
                                cursor={length ? "pointer" : "default"}
                                key={character.id}
                              >
                                <PremiumAgentNotice>
                                  <Stack shrinkNone>
                                    <ResolvedImageAndCharacterAvatar
                                      character={character}
                                      size="medium"
                                    />
                                  </Stack>
                                  <Column align="start" justify="start" gap="1">
                                    <AgentCardTitleRow>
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
                                    </AgentCardTitleRow>
                                    <AgentCardDescription>
                                      {character.description}
                                    </AgentCardDescription>
                                  </Column>
                                </PremiumAgentNotice>
                                <CloneRow>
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
                                            onClick: () => {
                                              const cloneCategoryAgent = (
                                                categoryAgent,
                                              ) => {
                                                const { title } = categoryAgent;
                                                const options = {
                                                  ...cloneValue(categoryAgent),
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
                                              };
                                              return cloneCategoryAgent(
                                                character,
                                              );
                                            },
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
                                              (previousDeletedCharacterIDs) => [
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
                                            <DeleteConfirmText
                                              aria-label={i18n._({
                                                id: "BTpdhg" /* Click to confirm */,
                                              })}
                                              data-tooltip-content={i18n._({
                                                id: "BTpdhg" /* Click to confirm */,
                                              })}
                                              data-tooltip-id="global"
                                            >
                                              <Trans id="Aqw8Kb" /* Sure? */ />
                                            </DeleteConfirmText>
                                          )}
                                        >
                                          <DeleteIconSlot
                                            aria-label={i18n._({
                                              id: "t_YqKh" /* Remove */,
                                            })}
                                            data-tooltip-content={i18n._({
                                              id: "t_YqKh" /* Remove */,
                                            })}
                                            data-tooltip-id="global"
                                          >
                                            <TrashIcon className="h-[18px] w-[18px]" />
                                          </DeleteIconSlot>
                                        </ConfirmationButton>
                                      ) : null}
                                      {showButtons?.includes("add") ? null : (
                                        <AgentsCardPinButton
                                          data-element-id="agents-card-pin-button"
                                          data-element-key={character.id}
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
                                            let pinned;
                                            event.stopPropagation();
                                            if (
                                              character.type === "org-system" ||
                                              character.type === "system"
                                            ) {
                                              pinned = characterSettings[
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
                                                  pinned,
                                                },
                                              });
                                            } else {
                                              pinned = !character.pinned;
                                              handleUpdate({
                                                ...character,
                                                pinned,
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
                                                  pinned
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
                                        </AgentsCardPinButton>
                                      )}
                                    </Row>
                                  ) : null}
                                  <GrayPillButton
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
                                  >
                                    <Trans id="Qy8_Ab" /* Chat now */ />
                                  </GrayPillButton>
                                </CloneRow>
                              </OneAiCharacterBlockSection>
                            );
                          })}
                        </Stack>
                      );
                    };
                    return (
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
                        {renderAgentList(agent.data, {
                          showButtons: allowEditCreate
                            ? ["clone", "edit", "remove", "share"]
                            : [],
                        })}
                      </div>
                    );
                  })}
                </Stack>
              </>
            ) : null}
          </ContainerBox>
        ) : null}
      </div>
      {showAgents && filteredAgents?.length === 0 ? (
        <NoAgentsFoundColumn>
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
        </NoAgentsFoundColumn>
      ) : null}
    </CategoryTabsRow>
  );
}
