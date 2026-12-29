import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { type ThemedButtonProps, ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { type MenuPanelProps, MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type {
  ComponentProps,
  RefObject,
  Dispatch,
  MouseEventHandler,
  ReactNode,
  SetStateAction,
} from "react";

import { ConfigurableToggleSwitch } from "../../../shared/ui/ConfigurableToggleSwitch.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { useChatSession, useComposerModel, useComposerDraft } from "./context/composerContexts.ts";
import { ChevronUpIcon } from "../../../shared/icons/ChevronUpIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ArrowDownFromBarIcon } from "../../../shared/icons/ArrowDownFromBarIcon.tsx";
import { PlatformShortcut } from "../PlatformShortcut.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Menu, MenuButton, MenuItem } from "@headlessui/react";

import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";

import type { Message } from "../../../shared/types";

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
      <div className="inline-flex rounded-md items-stretch">
        <SendButton type="button" disabled={true} data-element-id="send-button">
          <LoadingSpinner aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span role="status">
            <Trans id="Uploading..." />
            <span className="tabular-nums ms-1">{attachmentTotals}%</span>
          </span>
        </SendButton>
        <CancelPendingSendButton
          type="button"
          aria-label={i18n._("Cancel")}
          {...tooltip(i18n._("Cancel"))}
          data-element-id="cancel-pending-send-button"
          onClick={() => {
            cancelWaitingSend();
            requestAnimationFrame(() => focusTextInput(true));
          }}
        >
          <CloseIcon aria-hidden="true" className="w-4 h-4" />
        </CancelPendingSendButton>
      </div>
    );
  if (loading)
    return hasDraftContent && editingIndex === -1 && clientSideModel ? (
      <ThemedButton
        size="compact"
        onClick={submitMessage}
        disabled={!hasDraftContent || inert}
        data-element-id="send-button"
        className="truncate"
      >
        <ArrowDownFromBarIcon className="w-4 h-4" />
        <Trans id="Queue" />
      </ThemedButton>
    ) : null;
  if (editingIndex > -1 || hasDraftContent)
    return (
      <div>
        <div className="inline-flex rounded-md items-stretch">
          <ThemedButton
            size="compact"
            onClick={submitMessage}
            disabled={!hasDraftContent || inert}
            data-element-id="send-button"
            className={`truncate ${editingIndex === -1 ? "rounded-e-none" : ""}`}
          >
            {editingIndex > -1 ? (
              <>
                {messages[editingIndex].role === "user" ? (
                  <span>
                    <Trans id="Regenerate" /> <PlatformShortcut>↵</PlatformShortcut>
                  </span>
                ) : (
                  <span>
                    <Trans id="Update" /> <PlatformShortcut>↵</PlatformShortcut>
                  </span>
                )}
              </>
            ) : (
              i18n._("Send")
            )}
          </ThemedButton>
          {editingIndex === -1 ? (
            <Menu as="div" className="relative flex">
              <MoreOptions
                as={MenuButton}
                size="compact"
                data-element-id="more-options-button"
                disabled={!hasDraftContent || inert}
                className="rounded-s-none"
              >
                <ScreenReaderText>
                  <Trans id="Open options" />
                </ScreenReaderText>
                <ChevronUpIcon aria-hidden="true" className="w-5 h-5" />
              </MoreOptions>
              <ChatInputOptions data-element-id="chat-input-options-menu" anchor="top end">
                <div className="grid grid-cols-1 mb-1 w-[200px] ring-inset ring-1 ring-black/5 dark:ring-white/[15%] rounded-xl bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06)] p-1 dark:bg-[--main-dark-popup-color]">
                  <MenuItem>
                    <ChatInputEnterToSendToggle
                      data-element-id="chat-input-enter-to-send-toggle"
                      enabled={enterToSend}
                      setEnabled={setEnterToSend}
                      label={i18n._("Enter to send")}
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
                        <Trans id="Queue message" />
                      </span>
                    </ChatInputInsertSeparatorButton>
                  </MenuItem>
                </div>
              </ChatInputOptions>
            </Menu>
          ) : null}
        </div>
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
    <div className="flex items-center justify-end gap-1">
      {loading && editingIndex === -1 && !hasDraftContent ? (
        <ThemedButton
          theme="red"
          size="compact"
          onClick={stopGenerators}
          data-element-id="stop-button"
        >
          <span>
            <Trans id="Stop" />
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
                i18n._("Edit the message without regenerating the rest of the conversation."),
              )}
              className="truncate"
            >
              <span>
                <Trans id="Replace" /> <PlatformShortcut>⌥↵</PlatformShortcut>
              </span>
            </ThemedButton>
          ) : null}
          <ThemedButton
            theme="transparent"
            size="compact"
            onClick={cancelEditing}
            disabled={loading}
            data-element-id="cancel-edit-message-button"
            className="truncate"
          >
            <Trans id="Cancel" /> <PlatformShortcut>⎋</PlatformShortcut>
          </ThemedButton>
        </>
      ) : null}
    </div>
  );
}

function SendButton(props: ButtonProps) {
  return (
    <Button
      className="font-medium inline-flex items-center justify-center gap-1.5 text-sm px-3 antialiased text-slate-600 dark:text-slate-300 h-9 leading-5 rounded-s-lg sm:px-3.5"
      {...props}
    />
  );
}

function CancelPendingSendButton(props: ButtonProps) {
  return (
    <Button
      className="focus-visible:outline-slate-500 rounded-lg font-semibold inline-flex items-center justify-center gap-1.5 transition-colors text-sm h-9 w-9 text-center antialiased focus-visible:outline-offset-2 text-slate-600 dark:text-slate-300 leading-5 rounded-s-none aspect-square border-s !px-0 border-slate-300 hover:bg-black/5 active:bg-black/10 dark:border-neutral-700 dark:hover:bg-white/10 dark:active:bg-white/15 dark:focus-visible:outline-slate-400"
      {...props}
    />
  );
}

function MoreOptions(props: Omit<ThemedButtonProps, "as" | "size"> & { as?: any; size?: string }) {
  return (
    <ThemedButton
      {...props}
      className={joinClassNames(
        "data-[open]:bg-blue-800 !px-0 w-9 aspect-square border-s border-black/40 disabled:border-black/5",
        props.className,
      )}
    />
  );
}

function ChatInputOptions(props: MenuPanelProps) {
  return (
    <MenuPanel
      transition
      className="transition data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in z-50 focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[enter]:duration-100 data-[leave]:duration-75"
      {...props}
    />
  );
}

function ChatInputEnterToSendToggle(props: ComponentProps<typeof ConfigurableToggleSwitch>) {
  return (
    <ConfigurableToggleSwitch
      className="antialiased px-2 py-0.5 text-slate-900 dark:text-white text-sm font-normal leading-5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-between gap-1"
      {...props}
    />
  );
}

function ChatInputInsertSeparatorButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="antialiased text-slate-900 dark:text-white rounded-lg text-sm font-normal leading-5 data-[focus]:bg-slate-100 dark:data-[focus]:bg-white/20 dark:active:bg-white/25 w-full flex items-center justify-start gap-2"
      {...props}
    />
  );
}
