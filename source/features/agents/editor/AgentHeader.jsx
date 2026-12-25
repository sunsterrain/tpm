import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.jsx";
import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.jsx";
import { GradientMagicWandIcon } from "../AgentsPageElements.jsx";
import { ReactIconsLargeSolidPack__ } from "../../../shared/icons/ReactIconsLargeSolidPack.js";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { Menu } from "@headlessui/react";
import { formatDistanceToNow } from "date-fns";
import { Fragment } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { GreenStatusDot } from "../../../shared/ui/common/GreenStatusDot.jsx";
import { GrayStatusDot } from "../../../shared/ui/common/GrayStatusDot.jsx";
import { InlineMono } from "../../../shared/ui/common/InlineMono.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import {
  AgentHeaderActions,
  AgentHeaderTitle,
  AgentsEditorHistoryButton,
  AgentsEditorHistoryMenu,
  AgentsEditorHistoryMenuItem,
  AiAgentEditorHeader,
  AmountText,
  ButtonMenuItem,
  ChangeHistorySection,
  CurrentVersionText,
  PhoneCloseIcon,
} from "./AgentHeaderElements.jsx";

export function AgentHeader({
  editorHeaderClassName,
  avatarURL,
  characterTitle,
  _,
  setState,
  pinned,
  isExistingCharacter,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  handleThemedButtonClick,
  agentEditorStateFlag,
  isUpdating,
  isAvatarUploading,
  isLoadingLimits,
  handleSaveAgent,
  closeIfConfirmed,
}) {
  return (
    <AiAgentEditorHeader
      data-element-id="ai-agent-editor-header"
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
            avatarURL
              ? "border-gray-200 dark:border-zinc-700"
              : "border-dashed border-gray-400 dark:border-zinc-600"
          }
        >
          {avatarURL ? (
            <ResolvedImageAndCharacterAvatar
              character={{
                avatarURL,
              }}
              size="medium"
            />
          ) : (
            <GradientMagicWandIcon />
          )}
        </CenteredRow>
        <div>
          <AgentHeaderTitle>
            <Text truncate>
              {characterTitle ||
                _({
                  id: "ObO4w4" /* New AI agent */,
                })}
            </Text>
            <IconButton
              data-element-id="agents-editor-pin-button"
              onClick={() => setState(!pinned)}
              data-tooltip-id="global"
              data-tooltip-content={
                pinned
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
                pinned
                  ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
              )}
            >
              {pinned ? (
                <PinFilledIcon className="text-blue-500 h-4 w-4" />
              ) : (
                <PinOutlineIcon className="text-gray-400 h-4 w-4" />
              )}
            </IconButton>
          </AgentHeaderTitle>
          <InlineRow gap="1" scale="xs" tone="gray">
            {isExistingCharacter ? (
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
              <AgentsEditorHistoryButton data-element-id="agents-editor-history-button">
                <ScreenReaderText>
                  <Trans id="9isz8N" /* Change history */ />
                </ScreenReaderText>
                <ReactIconsLargeSolidPack__ className="w-4 h-4 text-gray-400" />
              </AgentsEditorHistoryButton>
              <PopTransition>
                <AgentsEditorHistoryMenu
                  data-element-id="agents-editor-history-menu"
                  modal={false}
                  anchor={{
                    to: "bottom",
                    gap: 8,
                  }}
                  className="w-[500px]"
                >
                  <Stack py="1">
                    <ChangeHistorySection>
                      <Trans id="x6LYhd" /* Change History */ />
                    </ChangeHistorySection>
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
                          <ButtonMenuItem
                            onClick={() =>
                              onSelectHistoryVersion(historyVersion)
                            }
                            disabled={
                              !onSelectHistoryVersion ||
                              historyVersion.isDeleted
                            }
                            key={historyVersion.id}
                          >
                            <AgentsEditorHistoryMenuItem
                              data-element-id="agents-editor-history-menu-item"
                              data-element-key={historyVersion.id}
                            >
                              <AmountText>{amount}.</AmountText>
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
                                  <CurrentVersionText>
                                    <Trans
                                      id="6vpaH4" /* (Current version) */
                                    />
                                  </CurrentVersionText>
                                )}
                              </Paragraph>
                              <AgentHeaderActions>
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
                              </AgentHeaderActions>
                            </AgentsEditorHistoryMenuItem>
                          </ButtonMenuItem>
                        );
                      })}
                    </div>
                  </Stack>
                </AgentsEditorHistoryMenu>
              </PopTransition>
            </Menu>
          ) : null}
          {isExistingCharacter ? (
            <ThemedButton
              data-element-id="save-ai-character-changes-button"
              onClick={handleThemedButtonClick}
              disabled={
                agentEditorStateFlag ||
                isUpdating ||
                isAvatarUploading ||
                isLoadingLimits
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
              onClick={handleSaveAgent}
              disabled={
                agentEditorStateFlag ||
                isUpdating ||
                isAvatarUploading ||
                isLoadingLimits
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
            disabled={agentEditorStateFlag || isUpdating || isAvatarUploading}
            onClick={closeIfConfirmed}
          >
            <Text from="small" hidden>
              <Trans id="dEgA5A" /* Cancel */ />
            </Text>
            <PhoneCloseIcon />
          </ThemedButton>
        </Row>
      </div>
    </AiAgentEditorHeader>
  );
}
