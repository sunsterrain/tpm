import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { PinOutlineIcon } from "../../icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { AgentsView3 } from "../../Agents.jsx";
import { CloseIcon } from "../../icons/ReactIconsFiveGlyphPack.jsx";
import { ReactIconsLargeSolidPack__ } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { formatDistanceToNow } from "date-fns";
import { Fragment } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { GreenStatusDot } from "../../components/common/GreenStatusDot.jsx";
import { GrayStatusDot } from "../../components/common/GrayStatusDot.jsx";
import { InlineMono } from "../../components/common/InlineMono.jsx";
export function AgentHeader({
  editorHeaderClassName,
  agentEditorState,
  agentEditorState2,
  D10,
  setState,
  agentEditorState3,
  isMissing,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  handleThemedButtonClick,
  agentEditorStateFlag,
  isUpdating,
  agentEditorStateFlag2,
  agentEditorStateFlag3,
  handleThemedButtonClick2,
  handleThemedButtonClick3,
}) {
  return (
    <div
      data-element-id="ai-agent-editor-header"
      className={joinClassNames(
        editorHeaderClassName || "top-0",
        "bg-white dark:bg-black fixed sm:sticky z-10 flex w-full items-center justify-between gap-5 border-b dark:border-zinc-700 px-5 py-3",
      )}
    >
      <Row gap="2">
        <CenteredRow
          rounded="md"
          bordered
          className={joinClassNames(
            "w-10 h-10",
            agentEditorState
              ? "border-gray-200 dark:border-zinc-700"
              : "border-dashed border-gray-400 dark:border-zinc-600",
          )}
        >
          {agentEditorState ? (
            <ResolvedImageAndCharacterAvatar
              character={{
                avatarURL: agentEditorState,
              }}
              size="medium"
            />
          ) : (
            <AgentsView3 />
          )}
        </CenteredRow>
        <div>
          <Row
            truncate
            className="max-w-[130px] sm:max-w-sm lg:max-w-md"
            fullWidth
            gap="1"
            weight="medium"
            extraClassName="dark:text-white"
            cursor="default"
          >
            <Text truncate>
              {agentEditorState2 ||
                D10({
                  id: "ObO4w4" /* New AI agent */,
                })}
            </Text>
            <IconButton
              data-element-id="agents-editor-pin-button"
              onClick={() => setState(!agentEditorState3)}
              data-tooltip-id="global"
              data-tooltip-content={
                agentEditorState3
                  ? D10({
                      id: "Vl0t8k" /* Unpin this AI agent on the main page */,
                    })
                  : D10({
                      id: "NGcwCb" /* Pin this AI agent on the main page */,
                    })
              }
              rounded="sm"
              transition="all"
              padding="icon"
              className={joinClassNames(
                agentEditorState3
                  ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
              )}
            >
              {agentEditorState3 ? (
                <PinFilledIcon className="text-blue-500 h-4 w-4" />
              ) : (
                <PinOutlineIcon className="text-gray-400 h-4 w-4" />
              )}
            </IconButton>
          </Row>
          <InlineRow
            gap="1"
            scale="xs"
            className="text-gray-600 dark:text-gray-400"
          >
            {isMissing ? (
              <>
                <GreenStatusDot />
                <Trans id="Opr5hc" /* In-use */ />
              </>
            ) : (
              <>
                <GrayStatusDot />
                <Trans id="eneWvv" /* Draft */ />
              </>
            )}
          </InlineRow>
        </div>
      </Row>
      <div>
        <Row gap="2" align="none">
          {showUpdateHistory && historyVersions?.length > 0 ? (
            <Menu as={Fragment}>
              <MenuButton
                data-element-id="agents-editor-history-button"
                className="flex justify-center items-center rounded-md bg-white p-2.5 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10"
              >
                <ScreenReaderText>
                  <Trans id="9isz8N" /* Change history */ />
                </ScreenReaderText>
                <ReactIconsLargeSolidPack__ className="w-4 h-4 text-gray-400" />
              </MenuButton>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <MenuItems
                  data-element-id="agents-editor-history-menu"
                  modal={false}
                  anchor={{
                    to: "bottom",
                    gap: 8,
                  }}
                  className="absolute z-50 w-[500px] text-slate-900 dark:text-white p-2 rounded-xl bg-white shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] focus:outline-none"
                >
                  <Stack py="1">
                    <Stack
                      antialiased
                      textSize="sm"
                      weight="semibold"
                      padding="2"
                    >
                      <Trans id="x6LYhd" /* Change History */ />
                    </Stack>
                    <div className="max-h-[200px] overflow-y-auto">
                      {historyVersions.map((historyVersion, index) => {
                        const amount = historyVersions.length - index;
                        const revertedFromID =
                          historyVersion.revertedFromID &&
                          historyVersions.find(
                            (historyVersion2) =>
                              historyVersion2.id ===
                              historyVersion.revertedFromID,
                          ) &&
                          historyVersions.length -
                            historyVersions.findIndex(
                              (historyVersion2) =>
                                historyVersion2.id ===
                                historyVersion.revertedFromID,
                            );
                        return (
                          <MenuItem
                            className="border-b border-gray-200 dark:border-zinc-700 pb-2 last:border-b-0 data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-800  transition-colors  cursor-pointer"
                            onClick={() =>
                              onSelectHistoryVersion(historyVersion)
                            }
                            disabled={
                              !onSelectHistoryVersion ||
                              historyVersion.isDeleted
                            }
                            key={historyVersion.id}
                          >
                            <Button
                              data-element-id="agents-editor-history-menu-item"
                              data-element-key={historyVersion.id}
                              scale="sm"
                              className="flex items-baseline justify-between gap-x-2 gap-y-1"
                              fullWidth
                              align="start"
                              padding="slim"
                            >
                              <span className="font-mono text-xs text-gray-400 dark:text-zinc-500 w-4 text-end">
                                {amount}.
                              </span>
                              <Paragraph className="grow" minZero>
                                {historyVersion.userName ? (
                                  <>
                                    <span className="font-medium text-gray-800 dark:text-gray-200 break-words">
                                      {historyVersion.userName}
                                    </span>{" "}
                                    {historyVersion.isDeleted ? (
                                      <Text tone="error">
                                        <Trans
                                          id="-CSItM" /* deleted this agent */
                                        />
                                      </Text>
                                    ) : revertedFromID ? (
                                      <>
                                        <Trans
                                          id="kpCbyf" /* rolled back to version */
                                        />{" "}
                                        <InlineMono>
                                          #{revertedFromID}
                                        </InlineMono>
                                      </>
                                    ) : (
                                      <Trans id="KZgEjH" /* made changes */ />
                                    )}
                                  </>
                                ) : (
                                  <>
                                    {revertedFromID ? (
                                      <>
                                        <Trans
                                          id="hZN-ZZ" /* Rolled back to version */
                                        />{" "}
                                        <InlineMono>
                                          #{revertedFromID}
                                        </InlineMono>
                                      </>
                                    ) : (
                                      <Trans
                                        id="aHBN1H" /* Changes were made */
                                      />
                                    )}
                                  </>
                                )}
                                {index === 0 && (
                                  <Text
                                    className="ms-2"
                                    inlineBlock
                                    scale="xs"
                                    extraClassName="text-green-500"
                                    weight="medium"
                                  >
                                    <Trans
                                      id="6vpaH4" /* (Current version) */
                                    />
                                  </Text>
                                )}
                              </Paragraph>
                              <Row gap="2" className="ps-10 sm:ps-6" noShrink>
                                <Text scale="xs" nowrap>
                                  {formatDistanceToNow(
                                    new Date(historyVersion.createdAt),
                                    {
                                      addSuffix: true,
                                    },
                                  )}
                                </Text>
                                {onSelectHistoryVersion && (
                                  <ReactIconsLargeSolidPack__ className="w-3 h-3 text-gray-400" />
                                )}
                              </Row>
                            </Button>
                          </MenuItem>
                        );
                      })}
                    </div>
                  </Stack>
                </MenuItems>
              </Transition>
            </Menu>
          ) : null}
          {isMissing ? (
            <ThemedButton
              data-element-id="save-ai-character-changes-button"
              onClick={handleThemedButtonClick}
              disabled={
                agentEditorStateFlag ||
                isUpdating ||
                agentEditorStateFlag2 ||
                agentEditorStateFlag3
              }
            >
              {agentEditorStateFlag || isUpdating ? <LoadingSpinner /> : null}
              <Text className="sm:block" hidden>
                <Trans id="IUwGEM" /* Save Changes */ />
              </Text>
              <Text block className="sm:hidden">
                <Trans id="tfDRzk" /* Save */ />
              </Text>
            </ThemedButton>
          ) : (
            <ThemedButton
              data-element-id="save-ai-character-button"
              onClick={handleThemedButtonClick2}
              disabled={
                agentEditorStateFlag ||
                isUpdating ||
                agentEditorStateFlag2 ||
                agentEditorStateFlag3
              }
            >
              {agentEditorStateFlag || isUpdating ? <LoadingSpinner /> : null}
              <span>
                <Trans id="tfDRzk" /* Save */ />
              </span>
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="agents-editor-cancel-button"
            theme="transparent"
            disabled={
              agentEditorStateFlag || isUpdating || agentEditorStateFlag2
            }
            onClick={handleThemedButtonClick3}
          >
            <Text className="sm:block" hidden>
              <Trans id="dEgA5A" /* Cancel */ />
            </Text>
            <CloseIcon className="block sm:hidden h-5 w-5 shrink-0" />
          </ThemedButton>
        </Row>
      </div>
    </div>
  );
}
