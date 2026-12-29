import type { Chat, Message } from "../../../shared/types";
import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";

import { RegenerateTitleButton } from "../ui/RegenerateTitleButton.tsx";
import { toast } from "react-hot-toast";
import { RefreshIcon } from "../../../shared/icons/RefreshIcon.tsx";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";

interface EditChatTitleDialogProps {
  dialogs: any;
  setChatTitle: (chatTitle: (previousChatTitle: string) => any) => void;
  preloadChatData: Chat | null;
  onEditChatTitle: ((...args: any[]) => void) | null | undefined;
  chatID: string;
  chatTitle: string | number | string[];
  isHeaderBusy: boolean;
  setIsHeaderBusy: (value: boolean) => void;
  createChatTitle: (messages: Message[]) => any;
  messages: Message[];
}

export function EditChatTitleDialog({
  dialogs,
  setChatTitle,
  preloadChatData,
  onEditChatTitle,
  chatID,
  chatTitle,
  isHeaderBusy,
  setIsHeaderBusy,
  createChatTitle,
  messages,
}: EditChatTitleDialogProps) {
  return (
    <AppDialog
      data-element-id="chat-edit-title-dialog"
      size="lg"
      open={dialogs.editTitle.isOpen}
      setOpen={(open: boolean) => {
        dialogs.editTitle.setOpen(open);
        if (!open) {
          setChatTitle((previousChatTitle) => preloadChatData?.chatTitle || previousChatTitle);
        }
      }}
      title={i18n._("Edit chat title")}
      showCloseButton={false}
    >
      <form
        data-element-id="chat-edit-title-form"
        onSubmit={(event) => {
          event.preventDefault();
          dialogs.editTitle.setOpen(false);
          onEditChatTitle?.(chatID, chatTitle);
        }}
        className="flex flex-col mt-4 gap-4"
      >
        <div className="flex items-center gap-2">
          <ChatEditTitle
            data-element-id="chat-edit-title-input"
            dir="auto"
            autoFocus={true}
            type="text"
            value={chatTitle}
            onChange={(event) => setChatTitle(event.target.value)}
            disabled={isHeaderBusy}
          />
          <RegenerateTitleButton
            data-element-id="chat-edit-title-regenerate-button"
            type="button"
            aria-label={i18n._("Regenerate title")}
            onClick={async (event) => {
              event.preventDefault();
              setIsHeaderBusy(true);
              try {
                const chatTitle = await createChatTitle(messages);
                if (chatTitle) {
                  setChatTitle(chatTitle);
                }
              } catch (error) {
                console.error("Error regenerating title:", error);
                toast.error(i18n._("Failed to regenerate title."));
              } finally {
                setIsHeaderBusy(false);
              }
            }}
            disabled={isHeaderBusy}
            {...tooltip(i18n._("Regenerate title"))}
            className="disabled:animate-spin"
          >
            <RefreshIcon className="w-5 h-5" />
          </RegenerateTitleButton>
        </div>
        <div className="flex items-center justify-center gap-2">
          <ThemedButton
            data-element-id="chat-edit-title-save-button"
            type="submit"
            disabled={isHeaderBusy}
          >
            <Trans id="Save" />
          </ThemedButton>
          <ThemedButton
            data-element-id="chat-edit-title-cancel-button"
            theme="white"
            onClick={() => {
              dialogs.editTitle.setOpen(false);
              setChatTitle((previousChatTitle) => preloadChatData?.chatTitle || previousChatTitle);
            }}
            disabled={isHeaderBusy}
          >
            <Trans id="Cancel" />
          </ThemedButton>
        </div>
      </form>
    </AppDialog>
  );
}

function ChatEditTitle(props: FieldProps) {
  return (
    <Field
      variant="insetSelect"
      className="rounded-xl px-3 w-full text-base py-3 h-full dark:disabled:bg-white/5"
      layout="plain"
      {...props}
    />
  );
}
