import type { RefObject } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { useChatSession, useComposerModel, useComposerDraft } from "./context/composerContexts.ts";
import { ChevronUpIcon } from "../../../shared/icons/ChevronUpIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { ArrowDownFromBarIcon } from "../../../shared/icons/ArrowDownFromBarIcon.tsx";
import { PlatformShortcut } from "../PlatformShortcut.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import {
  CancelPendingSendButton,
  ChatInputEnterToSendToggle,
  ChatInputInsertSeparatorButton,
  ChatInputOptions,
  EnterToSendGrid,
  MoreOptions,
  SendButton,
} from "./SendControlsElements.tsx";
import type { Message } from "../../../shared/types";
import type { Dispatch, MouseEventHandler, ReactNode, SetStateAction } from "react";

interface SendControlButtonsProps {
  inert: boolean;
  attachmentTotals: ReactNode;
  cancelWaitingSend: () => void;
  focusTextInput: (value?: boolean) => void;
  loading: boolean;
  hasDraftContent: boolean;
  editingIndex: number;
  clientSideModel: boolean;
  submitMessage: MouseEventHandler<any>;
  messages: Message[];
  enterToSend: boolean;
  setEnterToSend: Dispatch<SetStateAction<boolean>>;
  handleMessageContentUpdate: (value: (draft: any) => string) => void;
  textInputRef: RefObject<HTMLTextAreaElement | null>;
}

function SendControlButtons({
  inert,
  attachmentTotals,
  cancelWaitingSend,
  focusTextInput,
  loading,
  hasDraftContent,
  editingIndex,
  clientSideModel,
  submitMessage,
  messages,
  enterToSend,
  setEnterToSend,
  handleMessageContentUpdate,
  textInputRef,
}: SendControlButtonsProps) {
  if (inert)
    return (
      <Stack layout="inline" rounded="md" align="stretch">
        <SendButton type="button" disabled={true} data-element-id="send-button">
          <LoadingSpinner aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span role="status">
            <Trans id="GxkJXS" /* Uploading... */ />
            <Text tabular ms="1">
              {attachmentTotals}%
            </Text>
          </span>
        </SendButton>
        <CancelPendingSendButton
          type="button"
          aria-label={i18n._({
            id: "dEgA5A" /* Cancel */,
          })}
          {...tooltip(
            i18n._({
              id: "dEgA5A" /* Cancel */,
            }),
          )}
          data-element-id="cancel-pending-send-button"
          onClick={() => {
            cancelWaitingSend();
            requestAnimationFrame(() => focusTextInput(true));
          }}
        >
          <CloseIcon aria-hidden="true" size="4" />
        </CancelPendingSendButton>
      </Stack>
    );
  if (loading)
    return hasDraftContent && editingIndex === -1 && clientSideModel ? (
      <ThemedButton
        size="compact"
        onClick={submitMessage}
        disabled={!hasDraftContent || inert}
        data-element-id="send-button"
        truncate
      >
        <ArrowDownFromBarIcon size="4" />
        <Trans id="b24kPi" /* Queue */ />
      </ThemedButton>
    ) : null;
  if (editingIndex > -1 || hasDraftContent)
    return (
      <div>
        <Stack layout="inline" rounded="md" align="stretch">
          <ThemedButton
            size="compact"
            onClick={submitMessage}
            disabled={!hasDraftContent || inert}
            data-element-id="send-button"
            truncate
            joined={editingIndex === -1 ? "start" : undefined}
          >
            {editingIndex > -1 ? (
              <>
                {messages[editingIndex].role === "user" ? (
                  <span>
                    <Trans id="6exX-8" /* Regenerate */ /> <PlatformShortcut>↵</PlatformShortcut>
                  </span>
                ) : (
                  <span>
                    <Trans id="EkH9pt" /* Update */ /> <PlatformShortcut>↵</PlatformShortcut>
                  </span>
                )}
              </>
            ) : (
              i18n._({
                id: "JlFcis" /* Send */,
              })
            )}
          </ThemedButton>
          {editingIndex === -1 ? (
            <Dropdown position="relative" layout="row">
              <MoreOptions
                as={MenuButton}
                size="compact"
                data-element-id="more-options-button"
                disabled={!hasDraftContent || inert}
                joined="end"
              >
                <ScreenReaderText>
                  <Trans id="aR3Jrq" /* Open options */ />
                </ScreenReaderText>
                <ChevronUpIcon aria-hidden="true" size="5" />
              </MoreOptions>
              <ChatInputOptions data-element-id="chat-input-options-menu" anchor="top end">
                <EnterToSendGrid>
                  <MenuItem>
                    <ChatInputEnterToSendToggle
                      data-element-id="chat-input-enter-to-send-toggle"
                      enabled={enterToSend}
                      setEnabled={setEnterToSend}
                      label={i18n._({
                        id: "hOnuPw" /* Enter to send */,
                      })}
                    />
                  </MenuItem>
                  <MenuItem>
                    <ChatInputInsertSeparatorButton
                      data-element-id="chat-input-insert-separator-button"
                      onClick={() => {
                        handleMessageContentUpdate((draft) => {
                          const quotedDraft = draft + "\n----\n";
                          setTimeout(() => {
                            focusTextInput();
                            textInputRef.current?.setSelectionRange?.(
                              quotedDraft.length,
                              quotedDraft.length,
                              "forward",
                            );
                          }, 200);
                          return quotedDraft;
                        });
                      }}
                    >
                      <span>
                        <Trans id="RQWuCs" /* Queue message */ />
                      </span>
                    </ChatInputInsertSeparatorButton>
                  </MenuItem>
                </EnterToSendGrid>
              </ChatInputOptions>
            </Dropdown>
          ) : null}
        </Stack>
      </div>
    );
  return null;
}

export function SendControls() {
  const { messages, loading } = useChatSession();
  const { clientSideModel } = useComposerModel();
  const {
    draftContent,
    handleMessageContentUpdate,
    hasDraftContent,
    editingIndex,
    draftAttachments,
    attachmentTotals,
    submitMessage,
    saveEditedMessage,
    cancelEditing,
    stopGenerators,
    cancelWaitingSend,
    textInputRef,
    focusTextInput,
    enterToSend,
    setEnterToSend,
    inert,
  } = useComposerDraft();

  return (
    <Row justify="end" gap="1">
      {loading && editingIndex === -1 && !hasDraftContent ? (
        <ThemedButton
          theme="red"
          size="compact"
          onClick={stopGenerators}
          data-element-id="stop-button"
        >
          <span>
            <Trans id="ygCKqB" /* Stop */ />
          </span>
        </ThemedButton>
      ) : null}
      <SendControlButtons
        inert={inert}
        attachmentTotals={attachmentTotals}
        cancelWaitingSend={cancelWaitingSend}
        focusTextInput={focusTextInput}
        loading={loading}
        hasDraftContent={hasDraftContent}
        editingIndex={editingIndex}
        clientSideModel={clientSideModel}
        submitMessage={submitMessage}
        messages={messages}
        enterToSend={enterToSend}
        setEnterToSend={setEnterToSend}
        handleMessageContentUpdate={handleMessageContentUpdate}
        textInputRef={textInputRef}
      />
      {!inert && editingIndex > -1 ? (
        <>
          {messages[editingIndex].role === "user" ? (
            <ThemedButton
              theme="slate"
              size="compact"
              data-element-id="replace-only-button"
              onClick={() =>
                saveEditedMessage({
                  editingIndex,
                  content: draftContent,
                  attachmentFiles: draftAttachments,
                  regenerate: false,
                })
              }
              disabled={loading || !hasDraftContent}
              {...tooltip(
                i18n._({
                  id: "alTZor" /* Edit the message without regenerating the rest of the conversation. */,
                }),
              )}
              truncate
            >
              <span>
                <Trans id="fqSfXY" /* Replace */ /> <PlatformShortcut>⌥↵</PlatformShortcut>
              </span>
            </ThemedButton>
          ) : null}
          <ThemedButton
            theme="transparent"
            size="compact"
            onClick={cancelEditing}
            disabled={loading}
            data-element-id="cancel-edit-message-button"
            truncate
          >
            <Trans id="dEgA5A" /* Cancel */ /> <PlatformShortcut>⎋</PlatformShortcut>
          </ThemedButton>
        </>
      ) : null}
    </Row>
  );
}
