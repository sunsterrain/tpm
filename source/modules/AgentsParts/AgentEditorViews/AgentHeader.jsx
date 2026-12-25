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
import { Menu, MenuItem } from "@headlessui/react";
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
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../../components/ui/PopTransition.jsx";
export function AgentHeader({
  editorHeaderClassName,
  agentEditorState,
  agentEditorState2,
  _,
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
    <Stack
      data-element-id="ai-agent-editor-header"
      layout="row"
      align="center"
      justify="between"
      gap="5"
      fullWidth
      position="fixed"
      px="5"
      py="3"
      borderBottom
      fill="white"
      layer="10"
      className={joinClassNames(
        "dark:bg-black sm:sticky dark:border-zinc-700",
        editorHeaderClassName || "top-0",
      )}
    >
      <Row gap="2">
        <CenteredRow
          rounded="md"
          bordered
          box="10"
          className={
            agentEditorState
              ? "border-gray-200 dark:border-zinc-700"
              : "border-dashed border-gray-400 dark:border-zinc-600"
          }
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
                _({
                  id: "ObO4w4" /* New AI agent */,
                })}
            </Text>
            <IconButton
              data-element-id="agents-editor-pin-button"
              onClick={() => setState(!agentEditorState3)}
              data-tooltip-id="global"
              data-tooltip-content={
                agentEditorState3
                  ? _({
                      id: "Vl0t8k" /* Unpin this AI agent on the main page */,
                    })
                  : _({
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
          <InlineRow gap="1" scale="xs" tone="gray">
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
              <MenuTrigger
                data-element-id="agents-editor-history-button"
                layout="rowCenter"
                insetRing
                rounded="md"
                tone="grayFaint"
                fill="white"
                className="p-2.5 ring-gray-300 hover:bg-gray-50"
              >
                <ScreenReaderText>
                  <Trans id="9isz8N" /* Change history */ />
                </ScreenReaderText>
                <ReactIconsLargeSolidPack__ className="w-4 h-4 text-gray-400" />
              </MenuTrigger>
              <PopTransition>
                <MenuPanel
                  data-element-id="agents-editor-history-menu"
                  modal={false}
                  anchor={{
                    to: "bottom",
                    gap: 8,
                  }}
                  surface="popup"
                  tone="strong"
                  rounded="xl"
                  padding="2"
                  anchorGap="1"
                  placement="floating"
                  layer="50"
                  className="w-[500px]"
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
                              layout="plainRow"
                              gapX="2"
                              justify="between"
                              className="items-baseline gap-y-1"
                              fullWidth
                              align="start"
                              padding="slim"
                            >
                              <Text
                                tone="grayFaint"
                                scale="xs"
                                align="end"
                                mono
                                className="dark:text-zinc-500 w-4"
                              >
                                {amount}.
                              </Text>
                              <Paragraph growToFill minZero>
                                {historyVersion.userName ? (
                                  <>
                                    <Text
                                      tone="grayInk"
                                      weight="medium"
                                      breakWords
                                    >
                                      {historyVersion.userName}
                                    </Text>{" "}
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
                                    ms="2"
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
                              <Row gap="2" ps="10" className="sm:ps-6" noShrink>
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
                </MenuPanel>
              </PopTransition>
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
              <Text from="small" hidden>
                <Trans id="IUwGEM" /* Save Changes */ />
              </Text>
              <Text block from="onlyPhone">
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
            <Text from="small" hidden>
              <Trans id="dEgA5A" /* Cancel */ />
            </Text>
            <CloseIcon className="block sm:hidden h-5 w-5 shrink-0" />
          </ThemedButton>
        </Row>
      </div>
    </Stack>
  );
}
